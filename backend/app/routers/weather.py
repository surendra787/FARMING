from fastapi import APIRouter, Query
from app.schemas.weather import WeatherResponse
from app.services.weather_service import weather_service

router = APIRouter(prefix="/weather", tags=["Weather Forecast"])

@router.get("/current", response_model=WeatherResponse)
async def get_weather(
    lat: float = Query(28.6139, description="Latitude"),
    lon: float = Query(77.2090, description="Longitude")
):
    data = await weather_service.get_weather_data(lat, lon)
    return WeatherResponse(**data)
