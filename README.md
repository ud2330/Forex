# Forex Intelligence Suite

A full-stack currency tracking application with a React frontend and FastAPI backend.

```
forex-intelligence-suite/
├── backend/
│   ├── main.py                  # FastAPI app entry point
│   ├── requirements.txt
│   ├── models/
│   │   └── schemas.py           # Pydantic models
│   ├── routers/
│   │   ├── rates.py             # /api/rates
│   │   ├── calculator.py        # /api/calculator
│   │   ├── strength.py          # /api/strength
│   │   ├── news.py              # /api/news
│   │   └── timing.py            # /api/timing
│   └── services/
│       └── data_service.py      # All data generation logic
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js           # Dev proxy → backend :8000
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api/
        │   └── client.js        # Axios API calls
        ├── hooks/
        │   └── useFetch.js      # Generic data-fetching hook
        ├── components/
        │   ├── shared.jsx       # Theme, icons, Badge, Card, etc.
        │   ├── Sidebar.jsx
        │   └── TopNav.jsx
        └── pages/
            ├── WelcomeScreen.jsx
            ├── PairSelector.jsx
            ├── Dashboard.jsx
            ├── TimingModule.jsx
            ├── CalculatorModule.jsx
            ├── StrengthModule.jsx
            ├── NewsModule.jsx
            └── LearnModule.jsx
```

---

## How to Run

### Prerequisites
- Python 3.10+ installed
- Node.js 18+ installed

---

### 1 — Backend (FastAPI)

```bash
cd backend

# Create and activate a virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # macOS / Linux
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload --port 8000
```

The API will be available at: http://localhost:8000  
Interactive docs:               http://localhost:8000/docs

---

### 2 — Frontend (React + Vite)

Open a **new terminal tab**, then:

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at: http://localhost:5173

> The Vite dev server automatically proxies all `/api/*` requests to the
> FastAPI backend on port 8000 — no CORS issues, no extra config needed.

---

### Both servers must run simultaneously.

| Service  | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:5173     |
| Backend  | http://localhost:8000     |
| API Docs | http://localhost:8000/docs|

---

## Production Build

```bash
cd frontend
npm run build          # outputs to frontend/dist/
```

Then serve `dist/` with any static host (Nginx, Vercel, Netlify) and point
the API base URL to your deployed FastAPI instance.
