from pydantic import BaseModel, EmailStr
from typing import Optional

class UserRegister(BaseModel):
    email: str
    password: str
    full_name: str
    farm_size_acres: Optional[float] = 5.0
    crop_type: Optional[str] = "Wheat"
    location: Optional[str] = "Punjab, India"
    language: Optional[str] = "en"

class UserLogin(BaseModel):
    email: str
    password: str

class ForgotPassword(BaseModel):
    email: str

class UserProfile(BaseModel):
    id: str
    email: str
    full_name: str
    farm_size_acres: float
    crop_type: str
    location: str
    language: str

class AuthToken(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserProfile
