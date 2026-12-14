from dataclasses import dataclass
from pathlib import Path
from uuid import uuid4
import re

from ..services.embedding_service import embedding_service

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "data" / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
MAX_BYTES = 20 * 1024 * 1024


@dataclass
class Chunk:
    id: str
    document_id: str
    page: int
    text: str


DOCUMENTS: dict[str, dict] = {}


def _chunk_page(text: str, document_id: str, page: int, size: int = 110, overlap: int = 20) -> list[Chunk]:
    words = re.findall(r"\S+", text)
    chunks = []
    start = 0
    while start < len(words):
        end = min(start + size, len(words))
        value = " ".join(words[start:end]).strip()
        if value:
            chunks.append(Chunk(str(uuid4()), document_id, page, value))
        if end == len(words):
            break
        start = end - overlap
    return chunks


def ingest_pdf(filename: str, data: bytes) -> dict:
    try:
        from pypdf import PdfReader
    except ImportError as exc:
        raise ValueError("PDF support is not installed. Run: python3 -m pip install -r backend/requirements.txt") from exc
    if len(data) > MAX_BYTES:
        raise ValueError("PDF is too large. Maximum size is 20 MB.")
    if not data.startswith(b"%PDF"):
        raise ValueError("The uploaded file is not a valid PDF.")
    document_id = str(uuid4())
    path = UPLOAD_DIR / f"{document_id}.pdf"
    path.write_bytes(data)
    try:
        reader = PdfReader(str(path), strict=False)
        chunks = []
        for index, page in enumerate(reader.pages, start=1):
            text = (page.extract_text() or "").strip()
            chunks.extend(_chunk_page(text, document_id, index))
        if not chunks:
            path.unlink(missing_ok=True)
            raise ValueError("No selectable text was found. This PDF may be scanned; OCR is required.")
    except Exception:
        path.unlink(missing_ok=True)
        raise
    DOCUMENTS[document_id] = {"id": document_id, "filename": filename, "pages": len(reader.pages), "chunks": chunks, "path": str(path)}
    return {"id": document_id, "filename": filename, "pages": len(reader.pages), "chunks": len(chunks)}


def retrieve(document_id: str, question: str, limit: int = 5) -> list[Chunk]:
    document = DOCUMENTS.get(document_id)
    if not document:
        return []
    chunks: list[Chunk] = document["chunks"]
    vectors = embedding_service.encode([question] + [chunk.text for chunk in chunks])
    scores = vectors[1:] @ vectors[0]
    ranked = sorted(zip(chunks, scores), key=lambda pair: float(pair[1]), reverse=True)
    return [chunk for chunk, _ in ranked[:limit]]


def get_document(document_id: str):
    return DOCUMENTS.get(document_id)
