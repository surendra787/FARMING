# Pydantic Schemas Package Initialization
from pydantic import BaseModel
from typing import Optional, List, Dict, Any

class HealthResponse(BaseModel):
    status: str
    app: str
    version: str
