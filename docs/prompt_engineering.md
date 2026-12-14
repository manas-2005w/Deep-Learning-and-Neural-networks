# Prompt engineering module

Litera uses prompts with a role, explicit evidence boundary, task, constraints, and a requested output shape. This reduces ambiguity but cannot guarantee factual accuracy.

## Summary

```text
Role: careful academic research assistant.
Context: title, authors and supplied abstract.
Task: extract problem, objectives, methods, models, dataset, findings, limitations and future directions.
Constraints: use only supplied text; write “Not available in the supplied source” when absent.
Format: JSON with the named fields.
```

## RAG chat

```text
Answer only from retrieved evidence. Cite evidence as [Source N]. Say when evidence is insufficient. Separate paper statements from interpretation.
```

## Comparison

```text
Compare papers in a markdown table across objective, methodology, models, datasets, metrics, findings, limitations and future scope. Do not infer missing fields.
```

## Five prompt-design examples

1. Vague: “Summarize this paper.” Structured: specify audience, evidence boundary and named fields; this produces a repeatable academic summary.
2. Vague: “What is wrong with it?” Structured: ask for limitations and distinguish stated limitations from assistant interpretation.
3. Vague: “Compare these.” Structured: require one row per criterion and a source label per claim.
4. Vague: “Explain the model.” Structured: request a beginner explanation followed by technical details, using only the paper’s terminology.
5. Vague: “Find a gap.” Structured: ask for evidence-backed limitations first, then label any proposed future question as a hypothesis rather than a discovered fact.
