import math


def _dcg(values: list[int]) -> float:
    return sum((2 ** value - 1) / math.log2(index + 2) for index, value in enumerate(values))


def ranking_metrics(results: list[str], relevance: dict[str, int], k: int = 5) -> dict[str, float | int]:
    ranked = results[:k]
    binary = [1 if relevance.get(item, 0) > 0 else 0 for item in ranked]
    relevant_total = sum(1 for value in relevance.values() if value > 0)
    first_relevant = next((index + 1 for index, value in enumerate(binary) if value), None)
    ideal = sorted((value for value in relevance.values() if value > 0), reverse=True)[:k]
    dcg = _dcg([relevance.get(item, 0) for item in ranked])
    idcg = _dcg(ideal)
    return {
        "precision_at_k": round(sum(binary) / k, 4) if k else 0.0,
        "recall_at_k": round(sum(binary) / relevant_total, 4) if relevant_total else 0.0,
        "mrr": round(1 / first_relevant, 4) if first_relevant else 0.0,
        "ndcg": round(dcg / idcg, 4) if idcg else 0.0,
        "retrieved_relevant": sum(binary),
        "relevant_total": relevant_total,
    }


def evaluate_runs(runs: list[dict]) -> dict:
    output = {}
    for method in ("keyword", "semantic"):
        metric_rows = []
        for run in runs:
            metric_rows.append(ranking_metrics(
                run.get(f"{method}_results", []),
                {str(key): int(value) for key, value in run.get("relevance", {}).items()},
                int(run.get("k", 5)),
            ))
        if metric_rows:
            keys = ("precision_at_k", "recall_at_k", "mrr", "ndcg")
            output[method] = {key: round(sum(row[key] for row in metric_rows) / len(metric_rows), 4) for key in keys}
            output[method]["queries_evaluated"] = len(metric_rows)
        else:
            output[method] = {"precision_at_k": 0.0, "recall_at_k": 0.0, "mrr": 0.0, "ndcg": 0.0, "queries_evaluated": 0}
    return output
