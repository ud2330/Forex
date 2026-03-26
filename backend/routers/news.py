from fastapi import APIRouter
from services.data_service import make_news, make_upcoming_events

router = APIRouter()

@router.get("/")
def get_news():
    return make_news()

@router.get("/events")
def get_upcoming_events():
    return make_upcoming_events()
