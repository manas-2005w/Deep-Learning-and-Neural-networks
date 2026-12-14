from fastapi.testclient import TestClient
from app.main import app
from app.config import settings

client = TestClient(app)

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_summary_validation():
    response = client.post("/api/summarize", json={"mode":"long"})
    assert response.status_code == 422

def test_local_summary_fallback(monkeypatch):
    monkeypatch.setattr(settings, "gemini_api_key", None)
    monkeypatch.setattr(settings, "openai_api_key", None)
    response = client.post("/api/summarize", json={
        "paper": {"id":"demo", "title":"Demo paper", "abstract":"This is a short abstract."},
        "mode":"short"
    })
    assert response.status_code == 200
    assert response.json()["result"]["type"] == "extractive_fallback"

def test_evaluation_metrics():
    response = client.post("/api/evaluate", json={"runs":[{
        "query":"q1",
        "keyword_results":["a","b","c"],
        "semantic_results":["b","a","c"],
        "relevance":{"a":3,"b":2,"c":0},
        "k":3
    }]})
    assert response.status_code == 200
    assert response.json()["metrics"]["semantic"]["precision_at_k"] == 0.6667
