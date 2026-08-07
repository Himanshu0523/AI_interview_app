from fastapi import FastAPI

from app.api.interview import router as interview_router
from app.api.report import router as report_router
from app.api.resume import router as resume_router
from app.api.ws_interview import router as ws_router
from app.api.speech import router as speech_router
from app.core.session_store import sessions


app = FastAPI(
    title="AI Interviewer",
    version="1.0.0"
)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "AI Interviewer API Running"
    }
    
@app.get("/sessions")
def get_sessions():
    return {
        "sessions": list(sessions.keys())
    }

app.include_router(
    interview_router,
    prefix="/api/interview",
    tags=["Interview"]
)

app.include_router(
    report_router,
    prefix="/api/report",
    tags=["Report"]
)

app.include_router(
    resume_router,
    prefix="/api/resume",
    tags=["Resume"]
)

app.include_router(
    speech_router,
    prefix="/api/speech",
    tags=["Speech"]
)

app.include_router(
    ws_router
)

