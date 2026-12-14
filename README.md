# Litera — AI Research Discovery Platform

Litera is a full-stack academic research assistant for discovering real papers, searching by meaning, building a personal library, and asking grounded questions about research.

## Run locally

### Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The app uses OpenAlex for real academic metadata. Copy `backend/.env.example` to `backend/.env` and add a `GEMINI_API_KEY` to enable provider-backed summaries and chat. If the key is missing or the provider is temporarily unavailable, the UI uses an evidence-preserving extractive fallback.

### Environment configuration

```bash
cp backend/.env.example backend/.env
```

`GEMINI_API_KEY` is preferred. The backend uses Gemini's OpenAI-compatible endpoint through the already-installed `openai` client. An OpenAI key remains supported if `GEMINI_API_KEY` is omitted. Never commit `backend/.env` or paste a key into source code.

For a fully offline demo, leave both keys empty. Search still requires internet access to OpenAlex unless you replace the provider with a local dataset.

### Full-text paper chat

Install the backend dependencies after pulling the PDF RAG feature:

```bash
python3 -m pip install -r backend/requirements.txt
```

In **AI assistant**, choose **Upload paper PDF**. Litera extracts selectable text page by page, chunks it, retrieves the most relevant passages for each question, and includes page references in the answer. Scanned/image-only PDFs require OCR and are rejected with a clear message. Uploaded PDFs are kept in `backend/data/uploads` and are not executed.

## Product notes

- Search results are fetched from OpenAlex and normalized into a common paper model.
- Semantic mode uses `sentence-transformers/all-MiniLM-L6-v2` when installed, with a TF-IDF cosine fallback for lightweight local development.
- AI answers are grounded in available abstracts and labeled as generated interpretations.
- SQLite persists saved papers and notes; the schema is PostgreSQL-friendly.

See [project_report.md](reports/project_report.md), [prompt_engineering.md](docs/prompt_engineering.md), and [evaluation_report.md](reports/evaluation_report.md) for the academic deliverables.

## Testing and evaluation

Run backend tests with:

```bash
cd backend
pytest -q
```

The evaluation endpoint accepts reviewed ranking runs in this format and calculates Precision@K, Recall@K, MRR, and nDCG for keyword and semantic retrieval:

```json
{
  "runs": [
    {
      "query": "deep learning for medical image classification",
      "keyword_results": ["paper-id-1", "paper-id-2"],
      "semantic_results": ["paper-id-2", "paper-id-1"],
      "relevance": {"paper-id-1": 3, "paper-id-2": 2},
      "k": 5
    }
  ]
}
```

Use at least five reviewed queries and record the retrieval date, source, model, hardware, and latency in the final report. Do not report fabricated metrics.
