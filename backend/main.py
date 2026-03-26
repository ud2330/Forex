from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import rates, calculator, strength, news, timing

app = FastAPI(title="Forex Intelligence Suite API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(rates.router,      prefix="/api/rates",      tags=["Rates"])
app.include_router(calculator.router, prefix="/api/calculator", tags=["Calculator"])
app.include_router(strength.router,   prefix="/api/strength",   tags=["Strength"])
app.include_router(news.router,       prefix="/api/news",       tags=["News"])
app.include_router(timing.router,     prefix="/api/timing",     tags=["Timing"])

@app.get("/")
def root():
    return {"status": "ok", "message": "Forex Intelligence Suite API"}
