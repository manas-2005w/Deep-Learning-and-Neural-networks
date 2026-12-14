import html
import httpx
from ..config import settings
from ..models.schemas import Paper
from ..utils.text_cleaning import clean_text


def reconstruct_abstract(inverted: dict | None) -> str:
    if not inverted:
        return ""
    words = [(pos, word) for word, positions in inverted.items() for pos in positions]
    return clean_text(" ".join(word for _, word in sorted(words)))


def normalize(item: dict) -> Paper:
    loc = item.get("primary_location") or {}
    source = loc.get("source") or {}
    authors = [a.get("author", {}).get("display_name", "") for a in item.get("authorships", [])]
    concepts = [c.get("display_name", "") for c in item.get("concepts", [])[:6]]
    return Paper(id=item.get("id", "").split("/")[-1], title=item.get("title") or "Untitled paper",
                 abstract=reconstruct_abstract(item.get("abstract_inverted_index")), authors=[a for a in authors if a],
                 year=item.get("publication_year"), venue=source.get("display_name"), doi=item.get("doi"),
                 url=item.get("doi") or item.get("id"), pdf_url=loc.get("pdf_url"), source="OpenAlex",
                 citation_count=item.get("cited_by_count"), keywords=concepts,
                 open_access=bool((item.get("open_access") or {}).get("is_oa")))


async def enrich_abstract_from_crossref(paper: Paper) -> Paper:
    """Use Crossref's public metadata when OpenAlex has no abstract."""
    if paper.abstract or not paper.doi:
        return paper
    doi = paper.doi.replace("https://doi.org/", "").replace("http://doi.org/", "").strip()
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            response = await client.get(f"https://api.crossref.org/works/{doi}", headers={"User-Agent": "Litera/1.0"})
            response.raise_for_status()
            abstract = (response.json().get("message") or {}).get("abstract", "")
        abstract = clean_text(html.unescape(abstract))
        return paper.model_copy(update={"abstract": abstract}) if abstract else paper
    except Exception:
        return paper


async def search_openalex(query: str, page: int, limit: int, year: int | None = None, source: str | None = None) -> tuple[list[Paper], int]:
    params = {"search": query, "page": page, "per-page": limit, "mailto": settings.openalex_email or ""}
    filters = []
    if year: filters.append(f"from_publication_date:{year}-01-01,to_publication_date:{year}-12-31")
    if filters: params["filter"] = ",".join(filters)
    async with httpx.AsyncClient(timeout=18) as client:
        response = await client.get("https://api.openalex.org/works", params=params, headers={"User-Agent": "Litera/1.0"})
        response.raise_for_status()
        data = response.json()
    items = [normalize(x) for x in data.get("results", [])]
    if source: items = [p for p in items if source.lower() in (p.venue or "").lower() or source.lower() in p.source.lower()]
    return items, int(data.get("meta", {}).get("count", len(items)))


async def get_openalex(paper_id: str) -> Paper:
    async with httpx.AsyncClient(timeout=18) as client:
        response = await client.get(f"https://api.openalex.org/works/{paper_id}", params={"mailto": settings.openalex_email or ""})
        response.raise_for_status()
        return await enrich_abstract_from_crossref(normalize(response.json()))
