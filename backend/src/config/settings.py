"""Application settings and configuration"""
import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    """Application settings loaded from environment"""

    # API Configuration
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", 8000))
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    DEBUG: bool = ENVIRONMENT == "development"

    # OpenAI Configuration
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    OPENAI_MODEL: str = "gpt-4-turbo"
    MAX_TOKENS: int = 1024

    # Request limits
    MAX_MESSAGE_LENGTH: int = 5000
    MIN_MESSAGE_LENGTH: int = 1

    # CORS
    CORS_ORIGINS: list = ["*"]  # Update for production


settings = Settings()