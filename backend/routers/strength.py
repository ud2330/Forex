from fastapi import APIRouter
from services.data_service import make_strength

router = APIRouter()

@router.get("/")
def currency_strength():
    return make_strength()
