# Limitations and future scope

- OpenAlex abstracts are incomplete and often unavailable; full-text RAG requires a licensed or user-supplied document pipeline.
- The lightweight fallback is TF-IDF, while the intended semantic path uses `all-MiniLM-L6-v2`; model download and hardware affect latency.
- The prototype uses a local SQLite library and no authentication.
- Evaluation labels must be created and reviewed by domain experts before reporting research-grade metrics.
- Future work includes FAISS persistence, arXiv/Crossref adapters, PDF page citations, multilingual embeddings, reranking, human evaluation workflows, and PostgreSQL deployment.
