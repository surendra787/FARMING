from fastapi import APIRouter
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.gemini_service import gemini_service

router = APIRouter(prefix="/chat", tags=["AI Chatbot"])

@router.post("/query", response_model=ChatResponse)
async def chat_query(payload: ChatRequest):
    res = await gemini_service.generate_chat_response(payload.message, payload.language)
    return ChatResponse(**res)
