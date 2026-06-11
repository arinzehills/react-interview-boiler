"""Customer support routes"""
import logging
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from src.services.chat_service import ChatService

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/support", tags=["support"])
chat_service = ChatService()


@router.post("/chat")
async def chat_stream(request: dict):
    """
    Stream customer support chat response

    Args:
        request: JSON with 'message' field

    Returns:
        StreamingResponse with SSE formatted events
    """
    try:
        # Extract and validate message
        message = request.get("message", "").strip()

        if not message:
            raise ValueError("Message cannot be empty")

        if len(message) > 5000:
            raise ValueError("Message exceeds maximum length of 5000 characters")

        logger.info(f"Chat request received: {message[:50]}...")

        # Stream response from service
        return StreamingResponse(
            chat_service.stream_chat(message),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "X-Accel-Buffering": "no",
                "Connection": "keep-alive"
            }
        )

    except ValueError as e:
        logger.error(f"Validation error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )