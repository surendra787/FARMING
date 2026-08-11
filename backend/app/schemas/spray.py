from pydantic import BaseModel
from typing import Optional

class SprayRequest(BaseModel):
    disease_name: Optional[str] = None
    lat: Optional[float] = 28.6139
    lon: Optional[float] = 77.2090

class SprayRecommendation(BaseModel):
    status: str  # SAFE TO SPRAY or WAIT
    status_code: str  # safe, warning, danger
    headline: str
    best_spray_time: str
    rain_impact: str
    wind_impact: str
    humidity_impact: str
    chemical_dosage_advice: str
    safety_gear_required: bool
