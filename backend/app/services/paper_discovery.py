from ..providers.openalex import search_openalex, get_openalex
from .semantic_search import rank_papers


async def search(query, search_type="semantic", page=1, limit=10, year=None, source=None):
    papers, total = await search_openalex(query, page, limit, year, source)
    if search_type == "semantic": papers = rank_papers(query, papers)
    return papers, total


async def recommendations(paper_id: str):
    paper = await get_openalex(paper_id)
    papers, _ = await search_openalex(" ".join([paper.title] + paper.keywords[:3]), 1, 12)
    return [p for p in rank_papers(paper.title, papers) if p.id != paper.id][:6]
