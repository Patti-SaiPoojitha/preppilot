import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.auth_api import router as auth_router
from app.api.interview_api import router as interview_router
from app.models import activity
from app.database.db import Base, engine
from app.api.resume_api import router as resume_router
from app.models import interview_history
from app.api.history_api import (
    router as history_router
)
from app.api.dashboard_api import (
    router as dashboard_router
)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Poojitha's AI Interview Pilot",
    description="PrepPilot API with Pooja AI",
    version="1.0.0"
)

# -----------------------------
# CORS Configuration
# -----------------------------
# Set FRONTEND_URL on Render to your Vercel address (comma-separate several).
origins = ["http://localhost:5173"] + [
    url.strip().rstrip("/")
    for url in os.getenv("FRONTEND_URL", "").split(",")
    if url.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Routers
# -----------------------------
app.include_router(auth_router)
app.include_router(interview_router)
app.include_router(resume_router)
app.include_router(dashboard_router)
app.include_router(history_router)
# -----------------------------
# Health
# -----------------------------
@app.get("/")
def root():
    return {
        "message": "PrepPilot API running 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }