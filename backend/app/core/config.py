import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    PROJECT_NAME: str = "PARI"
    VERSION: str = "0.2.0"
    DESCRIPTION: str = "AI-powered Financial Home Assistant"

    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./database/pari.db")

    SECRET_KEY: str = os.getenv("SECRET_KEY", "dev-secret-key-change-this-before-deploying")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "10080"))  # 7 days

    CORS_ORIGINS: list = [
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
    ]

    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")


settings = Settings()
