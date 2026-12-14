from fastapi import APIRouter, HTTPException
from ..models.schemas import SummaryRequest, ChatRequest, CompareRequest
from ..providers.openalex import get_openalex
from ..services.llm_service import summarize, answer, compare
from ..services.fallback_ai import extractive_summary, grounded_answer
from ..services.pdf_rag import retrieve
from ..services.rag_answer import answer_with_chunks, fallback_with_chunks

router = APIRouter()

async def resolve(paper_id, paper):
    if paper:
        if not paper.abstract and paper.id:
            try: return await get_openalex(paper.id)
            except Exception: return paper
        return paper
    if paper_id: return await get_openalex(paper_id)
    raise HTTPException(422, "Provide paper_id or paper")

@router.post("/summarize")
async def summarize_paper(req: SummaryRequest):
    paper = await resolve(req.paper_id, req.paper)
    result = await summarize(paper, req.mode)
    return {"result": result if result else extractive_summary(paper, req.mode), "paper": paper}

@router.post("/chat")
async def chat(req: ChatRequest):
    if req.document_id:
        chunks = retrieve(req.document_id, req.question)
        if not chunks:
            raise HTTPException(404, "Uploaded paper text is not available. Please upload the PDF again.")
        result = await answer_with_chunks(req.question, chunks)
        return {"answer": result or fallback_with_chunks(req.question, chunks), "document_id": req.document_id, "sources": [{"page": c.page, "snippet": c.text[:280]} for c in chunks]}
    papers = ([req.paper] if req.paper else [])
    if not papers:
        papers = [await get_openalex(pid) for pid in req.paper_ids[:4]]
    elif not papers[0].abstract and papers[0].id:
        try: papers = [await get_openalex(papers[0].id)]
        except Exception: pass
    result = await answer(req.question, papers)
    return {"answer": result or grounded_answer(req.question, papers), "papers": papers}

@router.post("/compare")
async def compare_papers(req: CompareRequest):
    papers = [await get_openalex(pid) for pid in req.paper_ids]
    result = await compare(papers)
    return {"comparison": result or {"type":"structured_fallback", "papers":[p.model_dump() for p in papers], "notice":"Configure OPENAI_API_KEY for an LLM-generated comparison. No claims were inferred locally."}}
