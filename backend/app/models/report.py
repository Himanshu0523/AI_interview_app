from fastapi import APIRouter

from app.core.session_store import sessions
from app.services.report_service import generate_report

router = APIRouter()


@router.get("/{session_id}")
def get_report(session_id: str):

    session = sessions.get(session_id)

    if not session:
        return {
            "error": "Session not found"
        }

    return generate_report(session)