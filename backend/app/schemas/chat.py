from pydantic import BaseModel
from typing import Optional

class ChatRequest(BaseModel):
    message: str
    language: Optional[str] = "en"

class ChatResponse(BaseModel):
    reply: str
    suggested_actions: Optional[list[str]] = []
