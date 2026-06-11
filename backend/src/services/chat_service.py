"""Chat service - handles OpenAI integration"""
import logging
import json
from openai import OpenAI, APIError, RateLimitError, APIConnectionError
from src.config.settings import settings

logger = logging.getLogger(__name__)


class ChatService:
    """Service for handling customer support chat with OpenAI"""

    SYSTEM_PROMPT = """You are a helpful and professional customer support agent.

Your responsibilities:
- Answer customer questions clearly and concisely
- Provide solutions to common problems
- Be empathetic and respectful
- If you don't know something, be honest and offer to escalate
- Keep responses under 500 words
- Use a friendly, professional tone
- Maintain customer satisfaction as top priority"""

    def __init__(self):
        """Initialize OpenAI client"""
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)

    def stream_chat(self, user_message: str):
        """
        Stream chat response from OpenAI

        Args:
            user_message: User's message

        Returns:
            Generator yielding SSE formatted events
        """
        try:
            logger.info(f"Chat request: {user_message[:50]}...")

            # Create OpenAI stream
            stream = self.client.chat.completions.create(
                model=settings.OPENAI_MODEL,
                max_tokens=settings.MAX_TOKENS,
                stream=True,
                messages=[
                    {
                        "role": "system",
                        "content": self.SYSTEM_PROMPT
                    },
                    {
                        "role": "user",
                        "content": user_message
                    }
                ]
            )

            # Yield start event
            yield self._format_event("start", {"message": "Stream started"})

            # Stream response
            for chunk in stream:
                try:
                    if chunk.choices and len(chunk.choices) > 0:
                        delta = chunk.choices[0].delta
                        if delta and delta.content:
                            logger.info(f"Token: {delta.content[:30]}")
                            yield self._format_event("text", {"content": delta.content})
                except Exception as e:
                    logger.warning(f"Chunk error: {e}")
                    continue

            # Yield end event
            yield self._format_event("end", {"message": "Stream completed"})
            logger.info("Stream completed successfully")

        except RateLimitError:
            logger.warning("Rate limited by OpenAI")
            yield self._format_event("error", {
                "error": "Service temporarily unavailable. Please try again later."
            })

        except APIConnectionError as e:
            logger.error(f"Connection error: {e}")
            yield self._format_event("error", {
                "error": "Connection failed. Please check your internet."
            })

        except APIError as e:
            logger.error(f"OpenAI error: {e}")
            if e.status_code == 401:
                error_msg = "Authentication failed. Check API key."
            elif e.status_code >= 500:
                error_msg = "LLM service error. Please try again."
            else:
                error_msg = "Failed to process your message."

            yield self._format_event("error", {"error": error_msg})

        except Exception as e:
            logger.error(f"Unexpected error: {e}")
            yield self._format_event("error", {
                "error": "An unexpected error occurred."
            })

    @staticmethod
    def _format_event(event_type: str, data: dict) -> str:
        """Format SSE event"""
        event_data = {"type": event_type, **data}
        return f"data: {json.dumps(event_data)}\n\n"