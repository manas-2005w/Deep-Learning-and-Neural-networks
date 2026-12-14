from .embedding_service import embedding_service
from ..models.schemas import Paper


def rank_papers(query: str, papers: list[Paper]) -> list[Paper]:
    if not papers: return []
    texts = [f"{p.title}. {p.abstract}. {' '.join(p.keywords)}" for p in papers]
    vectors = embedding_service.encode([query] + texts)
    query_vector = vectors[0]
    scores = vectors[1:] @ query_vector
    ranked = []
    for paper, score in zip(papers, scores):
        ranked.append(paper.model_copy(update={"score": round(float(score), 4)}))
    return sorted(ranked, key=lambda p: p.score or 0, reverse=True)
