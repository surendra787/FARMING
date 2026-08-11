from fastapi import APIRouter
from typing import List
from app.schemas.government import SchemeItem, AgriCenter

router = APIRouter(prefix="/government", tags=["Government Schemes & Centers"])

@router.get("/schemes", response_model=List[SchemeItem])
async def get_schemes():
    return [
        SchemeItem(
            id="scheme-001",
            title="Pradhan Mantri Fasal Bima Yojana (PMFBY)",
            category="Insurance",
            provider="Ministry of Agriculture, India",
            benefit_amount="Up to 100% Crop Loss Cover",
            description="Comprehensive yield loss coverage for standing crops against non-preventable natural risks (Drought, Flood, Pests). Premium: 2% for Kharif, 1.5% for Rabi.",
            eligibility=["All farmers growing notified crops", "Sharecroppers and tenant farmers eligible"],
            apply_url="https://pmfby.gov.in"
        ),
        SchemeItem(
            id="scheme-002",
            title="PM-KISAN Samman Nidhi Scheme",
            category="Subsidy",
            provider="Central Government of India",
            benefit_amount="₹6,000 / year",
            description="Direct income support of ₹6,000 per year transferred in 3 equal installments of ₹2,000 directly into farmer bank accounts.",
            eligibility=["Small & Marginal landholder farmers", "Aadhaar verified bank account"],
            apply_url="https://pmkisan.gov.in"
        ),
        SchemeItem(
            id="scheme-003",
            title="Sub-Mission on Agricultural Mechanization (SMAM)",
            category="Subsidy",
            provider="Department of Agriculture",
            benefit_amount="40% to 50% Machine Subsidy",
            description="Financial assistance for purchasing tractors, power tillers, drone sprayers, and combine harvesters.",
            eligibility=["Individual farmers, SHGs, and Farmer Producer Organizations (FPOs)"],
            apply_url="https://agrimachinery.nic.in"
        ),
        SchemeItem(
            id="scheme-004",
            title="Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
            category="Infrastructure",
            provider="Ministry of Jal Shakti & Agriculture",
            benefit_amount="Up to 55% Micro-Irrigation Subsidy",
            description="Per Drop More Crop scheme subsidizing installation of drip and sprinkler irrigation systems.",
            eligibility=["Farmers with cultivable agricultural land and access to water source"],
            apply_url="https://pmksy.gov.in"
        )
    ]

@router.get("/centers", response_model=List[AgriCenter])
async def get_centers(lat: float = 28.6139, lon: float = 77.2090):
    return [
        AgriCenter(
            id="kvk-01",
            name="Krishi Vigyan Kendra (KVK) Regional Research Center",
            type="KVK",
            address="GT Road, Farm University Campus, Ludhiana",
            distance_km=3.2,
            phone="+91 161 240 1960",
            lat=lat + 0.015,
            lon=lon + 0.022
        ),
        AgriCenter(
            id="shop-02",
            name="IFFCO Kisan Sewa Kendra & Fertilizer Hub",
            type="Agro Store",
            address="Main Mandi Chowk, Sector 4",
            distance_km=1.8,
            phone="+91 98765 43210",
            lat=lat - 0.012,
            lon=lon + 0.018
        ),
        AgriCenter(
            id="govt-03",
            name="District Agriculture Officer (DAO) Administrative Block",
            type="Govt Office",
            address="Civil Lines, Near Collectorate",
            distance_km=4.5,
            phone="+91 161 243 0012",
            lat=lat + 0.028,
            lon=lon - 0.015
        ),
        AgriCenter(
            id="shop-04",
            name="Kisan Seed & Bio-Pesticide Depot",
            type="Shop",
            address="Grain Market Shop No. 42",
            distance_km=2.4,
            phone="+91 94170 12345",
            lat=lat - 0.020,
            lon=lon - 0.010
        )
    ]
