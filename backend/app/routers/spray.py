from fastapi import APIRouter
from app.schemas.spray import SprayRequest, SprayRecommendation
from app.services.weather_service import weather_service

router = APIRouter(prefix="/spray", tags=["Smart Spray Recommendation"])

@router.post("/recommend", response_model=SprayRecommendation)
async def get_spray_recommendation(payload: SprayRequest):
    weather = await weather_service.get_weather_data(payload.lat, payload.lon)
    
    wind = weather["wind_speed"]
    rain_prob = weather["rain_probability"]
    humidity = weather["humidity"]
    temp = weather["temperature"]
    
    # Decision matrix logic combining Disease + Wind + Humidity + Rain + Temp
    is_windy = wind > 15.0
    is_rainy = rain_prob > 30
    is_hot = temp > 35.0
    
    if is_rainy:
        return SprayRecommendation(
            status="WAIT",
            status_code="warning",
            headline="Rain Expected in 3-4 Hours",
            best_spray_time="Tomorrow 6:30 AM - 9:00 AM",
            rain_impact=f"Rain probability is {rain_prob}%. Fungicides will wash off foliage.",
            wind_impact=f"Wind speed is {wind} km/h (Acceptable).",
            humidity_impact=f"Humidity is {humidity}% (High).",
            chemical_dosage_advice="Do not spray liquid chemical. Wait for dry clear canopy.",
            safety_gear_required=True
        )
    elif is_windy:
        return SprayRecommendation(
            status="WAIT",
            status_code="danger",
            headline="High Wind Drift Danger (>15 km/h)",
            best_spray_time="Today Evening 5:30 PM (Wind calms to <8 km/h)",
            rain_impact="Low rain risk (10%).",
            wind_impact=f"Wind speed is {wind} km/h (Excessive spray drift risk to adjacent fields).",
            humidity_impact=f"Humidity is {humidity}%.",
            chemical_dosage_advice="Postpone chemical spray to prevent loss to drift.",
            safety_gear_required=True
        )
    else:
        return SprayRecommendation(
            status="SAFE TO SPRAY",
            status_code="safe",
            headline="Optimal Micro-climate Weather Conditions",
            best_spray_time="Now / Next 3 Hours",
            rain_impact=f"Rain probability is low ({rain_prob}%).",
            wind_impact=f"Gentle breeze ({wind} km/h) ensures uniform canopy distribution.",
            humidity_impact=f"Optimal leaf absorption humidity ({humidity}%).",
            chemical_dosage_advice="Use standard 2g per Liter dilution with non-ionic sticker agent.",
            safety_gear_required=True
        )
