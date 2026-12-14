# Evaluation report

## Demonstration checklist

1. Semantic search: `deep learning for medical image classification` — verify real OpenAlex metadata and ranked retrieval.
2. Summarization: select an accessible paper — verify problem and method are limited to supplied abstract/full text.
3. Recommendation: open a paper — verify the selected paper is excluded and related results retain source metadata.
4. RAG QA: ask a question about a selected paper — verify evidence and an honest unsupported-answer path.
5. Comparison: select two papers — verify missing fields are labeled rather than inferred.

## Reproducible metrics

The backend now calculates Precision@K, Recall@K, MRR and nDCG from reviewed runs submitted to `/api/evaluate` or stored in `data/evaluation/relevance.json`. The starter file intentionally contains no scores. Add at least five queries with reviewed relevance grades, then record model name, retrieval date, API source, hardware and latency. Do not fabricate scores.
