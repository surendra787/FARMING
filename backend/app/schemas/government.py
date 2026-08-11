from pydantic import BaseModel
from typing import List, Optional

class SchemeItem(BaseModel):
    id: str
    title: str
    category: str # Subsidy, Insurance, Loans, Infrastructure
    provider: str # Central Government, State Government, NABARD
    benefit_amount: str
    description: str
    eligibility: List[str]
    apply_url: str

class AgriCenter(BaseModel):
    id: str
    name: str
    type: str # KVK (Krishi Vigyan Kendra), Shop, Agro Store, Govt Office
    address: str
    distance_km: float
    phone: str
    lat: float
    lon: float
