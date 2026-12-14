from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import Base, engine
from .api import search, papers, ai, library, evaluation, documents

Base.metadata.create_all(bind=engine)
app = FastAPI(title=settings.app_name, version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"], allow_methods=["*"], allow_headers=["*"])
app.include_router(search.router, prefix="/api")
app.include_router(papers.router, prefix="/api")
app.include_router(ai.router, prefix="/api")
app.include_router(library.router, prefix="/api")
app.include_router(evaluation.router, prefix="/api")
app.include_router(documents.router, prefix="/api")

@app.get("/api/health")
def health():
    configured = bool(settings.gemini_api_key or settings.openai_api_key)
    provider = "Gemini-compatible endpoint" if settings.gemini_api_key else ("OpenAI" if settings.openai_api_key else "local extractive fallback")
    return {"status":"ok","database":"available","embedding_model":"sentence-transformers/all-MiniLM-L6-v2 with TF-IDF fallback","llm_provider":provider,"llm_configured":configured}
