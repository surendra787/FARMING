from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
from app.schemas.disease import DiseaseAnalysisResult
from app.services.gemini_service import gemini_service
from app.services.db_service import db_service

router = APIRouter(prefix="/disease", tags=["Disease Detection"])

@router.post("/analyze", response_model=DiseaseAnalysisResult)
async def analyze_disease(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be a valid image format.")
    
    contents = await file.read()
    raw_result = await gemini_service.analyze_crop_image(contents, file.filename)
    
    # Format and save result in database scan history
    saved_scan = db_service.add_scan(raw_result)
    return DiseaseAnalysisResult(**saved_scan)

@router.get("/history", response_model=List[DiseaseAnalysisResult])
async def get_history():
    scans = db_service.get_scans()
    return [DiseaseAnalysisResult(**s) for s in scans]

@router.get("/analytics")
async def get_analytics():
    scans = db_service.get_scans()
    total = len(scans)
    healthy = sum(1 for s in scans if s.get("is_healthy", False))
    diseased = total - healthy
    avg_recovery = round(sum(s.get("estimated_recovery_days", 0) for s in scans) / max(total, 1), 1)
    
    return {
        "total_scans": total,
        "healthy_crops": healthy,
        "diseased_crops": diseased,
        "average_recovery_days": avg_recovery,
        "weekly_activity": [
            {"day": "Mon", "scans": 4},
            {"day": "Tue", "scans": 7},
            {"day": "Wed", "scans": 3},
            {"day": "Thu", "scans": 9},
            {"day": "Fri", "scans": 6},
            {"day": "Sat", "scans": 12},
            {"day": "Sun", "scans": 8}
        ]
    }
