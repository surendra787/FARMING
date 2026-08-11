import uuid
from datetime import datetime
from typing import List, Dict, Any, Optional

class DatabaseService:
    """
    In-memory and JSON persistence store for KrishiAI user profiles, scans, and chat history.
    Provides instant fallback operations alongside Supabase.
    """
    def __init__(self):
        self.users: Dict[str, Dict[str, Any]] = {
            "demo@krishiai.com": {
                "id": "user-demo-001",
                "email": "demo@krishiai.com",
                "password": "password123",
                "full_name": "Ramesh Patel",
                "farm_size_acres": 12.5,
                "crop_type": "Wheat & Cotton",
                "location": "Ludhiana, Punjab, India",
                "language": "en"
            }
        }
        self.scans: List[Dict[str, Any]] = [
            {
                "id": "scan-101",
                "crop_name": "Tomato",
                "disease_name": "Tomato Early Blight",
                "confidence": 94.8,
                "severity": "Medium",
                "is_healthy": False,
                "cause": "Alternaria solani fungal spores spreading under warm, moist conditions.",
                "symptoms": ["Concentric dark spots on lower leaves", "Yellowing around leaf spots", "Defoliation starting from base"],
                "treatment": {
                    "organic": "Spray Neem Oil (5ml/L water) or Copper Hydroxide every 7 days.",
                    "chemical": "Mancozeb 75% WP (2g/L) or Chlorothalonil (2g/L).",
                    "dosage": "500 Liters of diluted spray solution per acre."
                },
                "estimated_recovery_days": 10,
                "preventive_tips": ["Maintain proper plant spacing", "Avoid overhead irrigation", "Apply mulch at soil base"],
                "created_at": "2026-08-10T10:30:00Z",
                "image_url": "https://images.unsplash.com/photo-1592417817098-8f3d6eb1626d?auto=format&fit=crop&w=600&q=80"
            },
            {
                "id": "scan-102",
                "crop_name": "Wheat",
                "disease_name": "Healthy Crop",
                "confidence": 98.2,
                "severity": "Healthy",
                "is_healthy": True,
                "cause": "Vigorous crop growth with optimal nitrogen levels.",
                "symptoms": ["Lush green leaves", "Robust tiller structure", "No rust marks"],
                "treatment": {
                    "organic": "Maintain regular weeding and compost enrichment.",
                    "chemical": "No chemical pesticide required.",
                    "dosage": "N/A"
                },
                "estimated_recovery_days": 0,
                "preventive_tips": ["Monitor for rust after rainfall", "Keep moisture balanced"],
                "created_at": "2026-08-08T14:15:00Z",
                "image_url": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
            }
        ]

    def register_user(self, data: dict) -> dict:
        email = data["email"].lower()
        if email in self.users:
            raise ValueError("User with this email already exists.")
        user_id = f"user-{uuid.uuid4().hex[:8]}"
        user_obj = {
            "id": user_id,
            "email": email,
            "password": data["password"],
            "full_name": data.get("full_name", "Farmer"),
            "farm_size_acres": data.get("farm_size_acres", 5.0),
            "crop_type": data.get("crop_type", "Wheat"),
            "location": data.get("location", "India"),
            "language": data.get("language", "en")
        }
        self.users[email] = user_obj
        return user_obj

    def authenticate_user(self, email: str, password: str) -> Optional[dict]:
        user = self.users.get(email.lower())
        if user and user["password"] == password:
            return user
        return None

    def add_scan(self, scan_data: dict) -> dict:
        scan_data["id"] = f"scan-{uuid.uuid4().hex[:8]}"
        scan_data["created_at"] = datetime.utcnow().isoformat() + "Z"
        self.scans.insert(0, scan_data)
        return scan_data

    def get_scans(self) -> List[dict]:
        return self.scans

db_service = DatabaseService()
