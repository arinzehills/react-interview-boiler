# Backend Project Structure

## 📁 Directory Organization (Modular Architecture)

```
backend/
├── main.py                    # Entry point (imports from src)
├── requirements.txt           # Python dependencies
├── .env                       # Environment variables
├── .env.example              # Example env template
│
└── src/                       # Source code (main module)
    ├── __init__.py
    ├── main.py               # FastAPI app initialization
    │
    ├── api/                  # API routes (routers)
    │   ├── __init__.py
    │   └── support.py        # Customer support endpoints
    │
    ├── services/             # Business logic layer
    │   ├── __init__.py
    │   └── chat_service.py   # Chat streaming service
    │
    ├── models/               # Data models/schemas
    │   └── __init__.py
    │
    ├── config/               # Configuration
    │   ├── __init__.py
    │   └── settings.py       # Settings & environment config
    │
    └── common/               # Shared utilities
        └── __init__.py
```

## 🏗️ Architecture Pattern

```
Request Flow:
User Request
    ↓
src/api/support.py (Route Handler)
    ↓
src/services/chat_service.py (Business Logic)
    ↓
OpenAI Client (LLM)
    ↓
Stream Response back to Client
```

## 📚 Module Responsibilities

### `src/main.py`
- FastAPI app initialization
- Middleware setup (CORS, error handlers)
- Route registration
- Startup/shutdown events

### `src/api/support.py`
- HTTP endpoint definition
- Request validation
- Response formatting
- Error handling (HTTP level)

### `src/services/chat_service.py`
- OpenAI integration
- Streaming logic
- Error handling (service level)
- System prompt definition

### `src/config/settings.py`
- Environment variable loading
- Configuration defaults
- Settings constants

### `src/models/`
- Request/response schemas
- Data validation models
- Type definitions

## 🚀 Running the Application

```bash
# From backend directory
python main.py
```

Server starts at: `http://localhost:8000`

## 🔄 Adding New Features

### To add a new endpoint:

1. **Create route in `src/api/`**:
   ```python
   # src/api/feedback.py
   from fastapi import APIRouter
   
   router = APIRouter(prefix="/api/feedback", tags=["feedback"])
   
   @router.post("/submit")
   async def submit_feedback(request: dict):
       # Handle feedback
       pass
   ```

2. **Register in `src/main.py`**:
   ```python
   from src.api.feedback import router as feedback_router
   app.include_router(feedback_router)
   ```

### To add business logic:

1. **Create service in `src/services/`**:
   ```python
   # src/services/feedback_service.py
   class FeedbackService:
       def process_feedback(self, data):
           # Business logic
           pass
   ```

2. **Use in route**:
   ```python
   from src.services.feedback_service import FeedbackService
   
   service = FeedbackService()
   result = service.process_feedback(data)
   ```

## 🔐 Environment Variables

Located in `.env`:
```
OPENAI_API_KEY=sk-proj-...
PORT=8000
HOST=0.0.0.0
ENVIRONMENT=development
```

## ✅ Benefits of This Structure

✅ **Scalability** - Easy to add new modules
✅ **Maintainability** - Clear separation of concerns
✅ **Testability** - Each layer can be tested independently
✅ **Reusability** - Services can be used by multiple routes
✅ **Configuration** - Centralized settings management
✅ **Production Ready** - Professional project structure

## 📝 Future Enhancements

- Add database layer (`src/database/`)
- Add middleware (`src/middleware/`)
- Add validators (`src/validators/`)
- Add schemas/models with Pydantic
- Add unit tests (`tests/`)
- Add logging configuration
- Add metrics/monitoring