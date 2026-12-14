from .llm_service import generate
from .prompt_templates import CHAT_PROMPT


def chunk_context(chunks):
    return "\n\n".join(f"[Source {i + 1}, page {chunk.page}] {chunk.text}" for i, chunk in enumerate(chunks))


async def answer_with_chunks(question: str, chunks):
    return await generate(
        CHAT_PROMPT + " Cite every factual claim using the supplied [Source N, page N] labels.",
        f"Question: {question}\n\nRetrieved paper evidence:\n{chunk_context(chunks)}",
    )


def fallback_with_chunks(question: str, chunks):
    if not chunks:
        return {"answer": "I could not retrieve evidence from the uploaded paper for that question.", "sources": []}
    source_text = "\n\n".join(f"[Page {chunk.page}] {chunk.text}" for chunk in chunks[:3])
    return {
        "answer": f"I found the following relevant passages in the uploaded paper:\n\n{source_text}\n\nThis local answer is extracted from the retrieved pages; it does not infer details beyond them.",
        "sources": [{"page": chunk.page, "snippet": chunk.text[:280]} for chunk in chunks],
    }
