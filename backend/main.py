#!/usr/bin/env python3
"""
Customer Support API - Entry Point
Run with: python main.py
"""

import uvicorn
import os
from dotenv import load_dotenv
from src.config.settings import settings

# Load environment variables
load_dotenv()

if __name__ == "__main__":
    print("=" * 50)
    print("🚀 Starting Customer Support API")
    print(f"📍 http://localhost:{settings.PORT}")
    print(f"📚 Docs: http://localhost:{settings.PORT}/docs")
    print("=" * 50)

    uvicorn.run(
        "src.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="debug" if settings.DEBUG else "info"
    )