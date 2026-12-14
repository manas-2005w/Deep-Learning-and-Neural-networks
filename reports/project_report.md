# Litera: AI-powered research paper discovery

## Abstract

Litera is a research discovery assistant that combines legitimate academic metadata, neural text representations, semantic retrieval, recommendations, and grounded language-model assistance in one web application.

## System and objectives

The system addresses the gap between keyword search and the time required to understand academic work. It retrieves OpenAlex works, normalizes metadata, ranks results with neural sentence embeddings when available, and persists a personal library.

## AI implementation

The production semantic path uses a pretrained Sentence Transformer (`all-MiniLM-L6-v2`) to embed titles, abstracts, keywords, and natural-language queries. Cosine similarity is used as a retrieval score. The application does not claim to train this model from scratch. A TF-IDF fallback makes the prototype runnable without a model download.

Summaries and comparisons use a provider adapter with an OpenAI-compatible model when configured. Otherwise, the app returns an extractive summary or a clearly labeled limitation. Chat prompts require retrieved evidence and source references.

## Architecture and engineering

React/Vite provides the frontend; FastAPI, Pydantic, SQLAlchemy and SQLite provide the backend; OpenAlex is accessed through a provider adapter. See [system_architecture.mmd](../architecture/system_architecture.mmd).

## Evaluation plan

The evaluation harness should use at least five manually judged queries and report Precision@K, Recall@K, MRR and nDCG for keyword versus semantic retrieval, plus human judgments for recommendation relevance, summary faithfulness and RAG citation correctness. Metrics must be generated from recorded labels, never invented.

## Conclusion

Litera demonstrates a complete, transparent AI engineering workflow while making uncertainty visible. Its next step is a curated evaluation set and a secure full-text ingestion layer.
