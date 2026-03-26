from fastapi import FastAPI, APIRouter, Query
from services.data_service import get_pairs, make_history, get_signal

router = APIRouter()

@router.get("/pairs")
def list_pairs():
    return get_pairs()

@router.get("/history")
def rate_history(base: float = Query(...), days: int = Query(30)):
    history = make_history(base, days)
    signal  = get_signal(history)
    current = history[-1]["rate"]
    high    = max(h["rate"] for h in history)
    low     = min(h["rate"] for h in history)
    return {
        "history":      history,
        "signal":       signal,
        "current_rate": current,
        "high_30d":     high,
        "low_30d":      low,
    }
