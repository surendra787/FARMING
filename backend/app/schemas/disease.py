from pydantic import BaseModel
from typing import List, Optional

class TreatmentDetail(BaseModel):
    organic: str
    chemical: str
    dosage: str

class DiseaseAnalysisResult(BaseModel):
    id: str
    crop_name: str
    disease_name: str
    confidence: float
    severity: str  # High, Medium, Low, Healthy
    is_healthy: bool
    cause: str
    symptoms: List[str]
    treatment: TreatmentDetail
    estimated_recovery_days: int
    preventive_tips: List[str]
    created_at: str
    image_url: Optional[str] = None
