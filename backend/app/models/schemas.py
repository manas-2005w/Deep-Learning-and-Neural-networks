from pydantic import BaseModel, Field


class Paper(BaseModel):
    id: str
    title: str
    abstract: str = ""
    authors: list[str] = []
    year: int | None = None
    venue: str | None = None
    doi: str | None = None
    url: str | None = None
    pdf_url: str | None = None
    source: str = "OpenAlex"
    citation_count: int | None = None
    keywords: list[str] = []
    open_access: bool = False
    score: float | None = None


class SearchResponse(BaseModel):
    items: list[Paper]
    total: int
    page: int
    limit: int
    search_type: str


class SummaryRequest(BaseModel):
    paper_id: str | None = None
    paper: Paper | None = None
    mode: str = Field(default="short", pattern="^(short|detailed)$")


class ChatRequest(BaseModel):
    question: str = Field(min_length=3, max_length=2000)
    paper_ids: list[str] = []
    paper: Paper | None = None
    document_id: str | None = None


class CompareRequest(BaseModel):
    paper_ids: list[str] = Field(min_length=2, max_length=4)


class SaveRequest(BaseModel):
    paper: Paper
    note: str = ""
