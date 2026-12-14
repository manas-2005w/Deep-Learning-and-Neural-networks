import os
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import normalize


class EmbeddingService:
    """Neural sentence embeddings in production; deterministic TF-IDF fallback for offline demos."""
    def __init__(self):
        self.model = None
        # Do not block API startup with a network download. Enable explicitly
        # after the model is available locally with LITERA_ENABLE_NEURAL_MODEL=1.
        if os.getenv("LITERA_ENABLE_NEURAL_MODEL", "0") != "1":
            return
        try:
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer("all-MiniLM-L6-v2")
        except Exception:
            self.model = None

    def encode(self, texts: list[str]) -> np.ndarray:
        if self.model:
            return self.model.encode(texts, normalize_embeddings=True)
        vectorizer = TfidfVectorizer(ngram_range=(1, 2), stop_words="english")
        return normalize(vectorizer.fit_transform(texts)).toarray()


embedding_service = EmbeddingService()
