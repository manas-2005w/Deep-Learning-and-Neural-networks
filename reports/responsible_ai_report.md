# Responsible AI report

Litera treats retrieval scores as ranking signals, not probabilities or proof of scientific relevance. It preserves provider attribution and shows when abstracts, citations, or open-access PDFs are unavailable.

The assistant is instructed to answer from retrieved evidence and identify unsupported questions. With no provider key, the local fallback is extractive and explicitly labeled. API keys stay server-side in environment variables.

Coverage depends on OpenAlex and can contain publication, language, venue, and indexing bias. Search results do not represent all research. The application does not bypass paywalls; accessible metadata and links are retained rather than redistributing restricted full text. A future upload flow must validate file size/type and isolate extracted text.

Saved papers and notes are stored locally for a single-user prototype. Authentication, encryption at rest, retention controls, and user-level isolation are future production requirements.
