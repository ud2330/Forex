from fastapi import APIRouter, Query
from services.data_service import make_history

router = APIRouter()

@router.get("/convert")
def convert(
    amount: float = Query(...),
    base: float   = Query(...),
    from_currency: str = Query(...),
    to_currency:   str = Query(...),
):
    history = make_history(base)
    rate    = history[-1]["rate"]
    raw     = amount * rate
    return {
        "amount":          amount,
        "rate":            rate,
        "raw":             round(raw, 4),
        "after_fee_1pct":  round(raw * 1.01 * 0.99, 4),
        "after_fee_2pct":  round(raw * 0.98, 4),
        "after_fee_3_5pct":round(raw * 0.965, 4),
        "from_currency":   from_currency,
        "to_currency":     to_currency,
    }

@router.get("/table")
def conversion_table(base: float = Query(...), from_currency: str = Query(...), to_currency: str = Query(...)):
    history = make_history(base)
    rate    = history[-1]["rate"]
    amounts = [100, 500, 1000, 5000, 10000, 50000]
    return [
        {
            "amount":           a,
            "gross":            round(a * rate, 2),
            "after_2pct_fee":   round(a * rate * 0.98, 2),
            "after_3_5pct_fee": round(a * rate * 0.965, 2),
        }
        for a in amounts
    ]
