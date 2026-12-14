def extractive_summary(paper, mode="short"):
    sentences = [s.strip() for s in paper.abstract.replace("?", ".").split(".") if s.strip()]
    body = ". ".join(sentences[: (5 if mode == "detailed" else 3)]) + ("." if sentences else "")
    return {"type":"extractive_fallback", "notice":"No LLM provider is configured. This is an extractive summary of the available abstract; unavailable fields are not inferred.", "paper_title":paper.title, "summary":body or "Abstract not available in the supplied source.", "fields":{"research_problem":body or "Not available in the supplied source", "methodology":"Not available in the supplied source", "findings":"Not available in the supplied source", "limitations":"Not available in the supplied source"}}


def grounded_answer(question, papers):
    if not papers:
        return {"answer":"I could not find a selected paper with usable evidence for this question.","sources":[]}
    p = papers[0]
    evidence = p.abstract or "Abstract not available."
    return {"answer":f"Based on the available abstract for **{p.title}**: {evidence}\n\nThis local fallback does not infer details that are absent from the abstract.","sources":[{"id":p.id,"title":p.title,"snippet":evidence[:280]}]}
