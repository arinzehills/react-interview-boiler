"""Data models and schemas"""
from typing import Optional


class ChatMessage:
    """Chat message object"""
    def __init__(self, message: str):
        self.message = message

    def validate(self) -> bool:
        """Validate message"""
        if not self.message:
            return False
        if len(self.message) > 5000:
            return False
        return True