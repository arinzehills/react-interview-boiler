# Customer Support API - Backend

FastAPI + OpenAI powered customer support streaming backend.

## 🚀 Quick Start

### 1. Setup Python Environment

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate     # Windows
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env and add your OpenAI API key
OPENAI_API_KEY=sk-...your-key-here...
```

### 4. Run the Server

```bash
# Development mode (with reload)
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Or using
uvicorn app.main:app --reload
```

Server will be running at: `http://localhost:8000`

## 📚 API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🔌 API Endpoints

### Health Check
```bash
GET /health
```

Response:
```json
{
  "status": "healthy",
  "environment": "development"
}
```

### Customer Support Chat (Streaming)
```bash
POST /api/support/chat
Content-Type: application/json

{
  "message": "How do I reset my password?"
}
```

**Response**: Server-Sent Events (SSE) stream

```
data: {"type": "start", "message": "Stream started"}

data: {"type": "text", "content": "Hello! "}

data: {"type": "text", "content": "I can help you reset your password."}

data: {"type": "end", "message": "Stream completed"}
```

## 📦 Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py           # FastAPI app initialization
│   ├── config.py         # Configuration & settings
│   └── models.py         # Pydantic request/response models
├── routes/
│   ├── __init__.py
│   └── support.py        # Customer support endpoints
├── requirements.txt      # Python dependencies
├── .env.example         # Environment variables template
└── README.md            # This file
```

## 🧪 Testing with cURL

```bash
# Test streaming response
curl -X POST http://localhost:8000/api/support/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"How do I reset my password?"}' \
  -N

# Test health check
curl http://localhost:8000/health
```

## 🔗 Frontend Integration

The React frontend can stream responses like this:

```javascript
const response = await fetch('http://localhost:8000/api/support/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: userMessage })
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  const chunk = decoder.decode(value);
  const lines = chunk.split('\n');

  for (const line of lines) {
    if (line.startsWith('data: ')) {
      const data = JSON.parse(line.slice(6));
      console.log(data); // Handle different event types
    }
  }
}
```

## ⚙️ Configuration

All settings in `app/config.py`:

- `OPENAI_API_KEY` - Your OpenAI API key
- `PORT` - Server port (default: 8000)
- `HOST` - Server host (default: 0.0.0.0)
- `ENVIRONMENT` - Environment (development/production)
- `OPENAI_MODEL` - Model to use (default: gpt-4-turbo)
- `MAX_TOKENS` - Max response tokens (default: 1024)

## 🔐 Security Notes

- API keys stored in `.env` (never commit `.env` file)
- Input validation on all requests
- Error handling without leaking sensitive info
- CORS configured (customize for production)
- Rate limiting recommended for production

## 🐛 Troubleshooting

**"No module named 'app'"**
- Make sure you're in the `backend/` directory
- Ensure virtual environment is activated

**"OPENAI_API_KEY not found"**
- Check `.env` file exists and has valid key
- Restart the server after updating `.env`

**CORS errors from React**
- CORS is allowed from all origins in development
- For production, update `allow_origins` in `app/main.py`

**Streaming not working**
- Ensure you're using proper SSE headers
- Check browser console for errors
- Verify OpenAI API key is valid

## 📝 License

MIT