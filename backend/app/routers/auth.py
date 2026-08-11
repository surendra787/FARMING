from fastapi import APIRouter, HTTPException, Depends
from app.schemas.auth import UserRegister, UserLogin, ForgotPassword, AuthToken, UserProfile
from app.services.db_service import db_service

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=AuthToken)
async def register(payload: UserRegister):
    try:
        user = db_service.register_user(payload.dict())
        profile = UserProfile(**user)
        return AuthToken(access_token=f"jwt-krishi-{profile.id}", user=profile)
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))

@router.post("/login", response_model=AuthToken)
async def login(payload: UserLogin):
    user = db_service.authenticate_user(payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    profile = UserProfile(**user)
    return AuthToken(access_token=f"jwt-krishi-{profile.id}", user=profile)

@router.post("/forgot-password")
async def forgot_password(payload: ForgotPassword):
    return {"message": f"Password reset instructions have been sent to {payload.email}."}

@router.get("/me", response_model=UserProfile)
async def get_current_user():
    # Return demo user profile
    demo_user = list(db_service.users.values())[0]
    return UserProfile(**demo_user)
