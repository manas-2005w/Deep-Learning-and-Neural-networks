from fastapi import APIRouter, HTTPException
from ..providers.openalex import get_openalex
from ..services.paper_discovery import recommendations

router = APIRouter()

@router.get("/papers/{paper_id}")
async def paper_detail(paper_id: str):
    try: return await get_openalex(paper_id)
    except Exception as exc: raise HTTPException(404, f"Paper not found: {exc}")

@router.post("/recommendations")
async def related_papers(payload: dict):
    try: return {"items": await recommendations(payload.get("paper_id", ""))}
    except Exception as exc: raise HTTPException(502, f"Recommendation provider unavailable: {exc}")
