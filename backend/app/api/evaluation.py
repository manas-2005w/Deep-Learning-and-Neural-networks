import json
from pathlib import Path
from fastapi import APIRouter
from ..services.evaluation_metrics import evaluate_runs

router = APIRouter()

@router.post("/evaluate")
def evaluate(payload: dict | None = None):
    data = payload
    if data is None:
        path = Path(__file__).resolve().parents[3] / "data" / "evaluation" / "relevance.json"
        data = json.loads(path.read_text()) if path.exists() else {}
    runs = data.get("runs", [])
    return {
        "status": "complete" if runs else "needs_labels",
        "message": "Metrics calculated from reviewed runs." if runs else "Add reviewed runs to data/evaluation/relevance.json before reporting metrics.",
        "metrics": evaluate_runs(runs),
    }
