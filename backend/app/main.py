# KrishiAI FastAPI Entry Point
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.utils.logger import logger
from app.schemas import HealthResponse
from app.routers import auth, disease, weather, spray, chat, government

app = FastAPI(
    title=settings.APP_NAME,
    description="KrishiAI – AI Field Doctor API Gateway",
    version="1.0.0"
)

# Configure CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Sub-Routers
app.include_router(auth.router)
app.include_router(disease.router)
app.include_router(weather.router)
app.include_router(spray.router)
app.include_router(chat.router)
app.include_router(government.router)

@app.get("/", response_model=HealthResponse, tags=["Health"])
async def root():
    """
    Root health check endpoint.
    """
    logger.info("Health check endpoint pinged.")
    return HealthResponse(
        status="online",
        app=settings.APP_NAME,
        version="1.0.0"
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=settings.DEBUG)
