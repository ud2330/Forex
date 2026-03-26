from fastapi import APIRouter, Query
from services.data_service import make_week, make_forecast

router = APIRouter()

@router.get("/weekly")
def weekly_timing(base: float = Query(...)):
    week      = make_week(base)
    best_day  = max(week, key=lambda x: x["rate"])["day"]
    worst_day = min(week, key=lambda x: x["rate"])["day"]
    return {"week": week, "best_day": best_day, "worst_day": worst_day}

@router.get("/forecast")
def hourly_forecast(base: float = Query(...)):
    return make_forecast(base)
