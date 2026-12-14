from fastapi import APIRouter, Query, HTTPException
from ..services.paper_discovery import search

router = APIRouter()

@router.get("/search")
async def search_papers(query: str = Query(min_length=2), search_type: str = "semantic", publication_year: int | None = None, source: str | None = None, limit: int = 10, page: int = 1):
    try:
        items, total = await search(query, search_type, max(page,1), min(max(limit,1),30), publication_year, source)
        return {"items": items, "total": total, "page": page, "limit": limit, "search_type": search_type}
    except Exception as exc:
        raise HTTPException(502, f"Academic provider unavailable: {exc}")
