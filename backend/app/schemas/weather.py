from pydantic import BaseModel
from typing import List, Optional

class HourlyForecast(BaseModel):
    time: str
    temp: float
    rain_prob: int
    humidity: int
    wind_speed: float

class WeatherResponse(BaseModel):
    location: str
    temperature: float
    condition: str
    icon: str
    humidity: int
    wind_speed: float
    rain_probability: int
    uv_index: float
    pressure: int
    forecast_hourly: List[HourlyForecast]
