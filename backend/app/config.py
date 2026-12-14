import os
from pathlib import Path
try:
    from pydantic_settings import BaseSettings, SettingsConfigDict
except ImportError:
    from pydantic import BaseModel
    class BaseSettings(BaseModel):
        def __init__(self, **data):
            fields = getattr(self, "model_fields", {})
            env_path = Path(__file__).resolve().parents[1] / ".env"
            file_values = {}
            if env_path.exists():
                for line in env_path.read_text().splitlines():
                    line = line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    key, value = line.split("=", 1)
                    file_values[key.strip()] = value.strip().strip("\"'")
            for name in fields:
                value = os.getenv(name.upper()) or file_values.get(name.upper())
                if value is not None:
                    data.setdefault(name, value)
            super().__init__(**data)
    class SettingsConfigDict(dict):
        pass


class Settings(BaseSettings):
    app_name: str = "Litera Research Discovery API"
    database_url: str = "sqlite:///./litera.db"
    openalex_email: str | None = None
    openai_api_key: str | None = None
    openai_model: str = "gpt-4o-mini"
    gemini_api_key: str | None = None
    gemini_model: str = "gemini-2.5-flash"
    llm_base_url: str | None = "https://generativelanguage.googleapis.com/v1beta/openai/"
    model_config = SettingsConfigDict(
        env_file=str(Path(__file__).resolve().parents[1] / ".env"),
        extra="ignore",
    )


settings = Settings()
