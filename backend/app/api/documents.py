from fastapi import APIRouter, File, HTTPException, UploadFile
from ..services.pdf_rag import ingest_pdf, get_document

router = APIRouter()


@router.post("/documents/upload")
async def upload_document(file: UploadFile = File(...)):
    if file.content_type not in {"application/pdf", "application/octet-stream"}:
        raise HTTPException(415, "Only PDF files are supported.")
    try:
        data = await file.read()
        return {"document": ingest_pdf(file.filename or "uploaded-paper.pdf", data)}
    except ValueError as exc:
        raise HTTPException(400, str(exc))
    except Exception as exc:
        raise HTTPException(400, f"Could not read PDF: {exc}")


@router.get("/documents/{document_id}")
def document_detail(document_id: str):
    document = get_document(document_id)
    if not document:
        raise HTTPException(404, "Document is not available in this server session.")
    return {"id": document["id"], "filename": document["filename"], "pages": document["pages"], "chunks": len(document["chunks"])}
