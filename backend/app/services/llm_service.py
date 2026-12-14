from ..config import settings
from .prompt_templates import SUMMARY_PROMPT, CHAT_PROMPT, COMPARISON_PROMPT


async def generate(instruction: str, context: str) -> str | None:
    api_key = settings.gemini_api_key or settings.openai_api_key
    if not api_key:
        return None
    from openai import AsyncOpenAI
    use_gemini = bool(settings.gemini_api_key)
    client_kwargs = {"api_key": api_key}
    if use_gemini:
        client_kwargs["base_url"] = settings.llm_base_url
    try:
        client = AsyncOpenAI(**client_kwargs)
        model = settings.gemini_model if use_gemini else settings.openai_model
        response = await client.chat.completions.create(model=model, temperature=0.1,
            messages=[{"role":"system","content":instruction},{"role":"user","content":context}], timeout=35)
        return response.choices[0].message.content
    except Exception:
        # Provider errors must not break the research workflow. Callers use the
        # evidence-preserving local fallback when this returns None.
        return None


async def summarize(paper, mode: str):
    context = f"Title: {paper.title}\nAuthors: {', '.join(paper.authors)}\nAbstract: {paper.abstract}"
    return await generate(SUMMARY_PROMPT + f" Detail level: {mode}.", context)


async def answer(question: str, papers: list):
    context = "\n\n".join(f"Source {i+1}: {p.title}\n{p.abstract}" for i, p in enumerate(papers))
    return await generate(CHAT_PROMPT, f"Question: {question}\n\nEvidence:\n{context}")


async def compare(papers: list):
    context = "\n\n".join(f"Paper {i+1}: {p.title}\n{p.abstract}" for i, p in enumerate(papers))
    return await generate(COMPARISON_PROMPT, context)
