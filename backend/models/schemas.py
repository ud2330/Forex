from pydantic import BaseModel
from typing import List, Optional

class CurrencyPair(BaseModel):
    code: str
    name: str
    base: float
    region: str
    volatility: str
    hours: str

class RatePoint(BaseModel):
    label: str
    rate: float
    sma7: float

class WeekPoint(BaseModel):
    day: str
    rate: float

class ForecastPoint(BaseModel):
    hour: str
    forecast: float

class Signal(BaseModel):
    up: bool
    pct: str

class HistoryResponse(BaseModel):
    history: List[RatePoint]
    signal: Signal
    current_rate: float
    high_30d: float
    low_30d: float

class WeeklyResponse(BaseModel):
    week: List[WeekPoint]
    best_day: str
    worst_day: str

class ForecastResponse(BaseModel):
    forecast: List[ForecastPoint]

class ConversionResult(BaseModel):
    amount: float
    rate: float
    raw: float
    after_fee_1pct: float
    after_fee_2pct: float
    after_fee_3_5pct: float
    from_currency: str
    to_currency: str

class StrengthItem(BaseModel):
    currency: str
    score: float
    change: float

class NewsItem(BaseModel):
    title: str
    effect: str
    impact: str
    direction: str

class UpcomingEvent(BaseModel):
    when: str
    event: str
    expected_impact: str
