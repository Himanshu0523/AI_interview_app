from fastapi import APIRouter

from app.core.session_store import sessions

router = APIRouter()


@router.get("/{session_id}")
def get_report(session_id: str):

    session = sessions.get(session_id)

    if not session:
        return {
            "error": "Session not found"
        }

    avg = (
        sum(session.scores) /
        len(session.scores)
        if session.scores else 0
    )

    return {
        "session_id": session_id,
        "role": session.role,
        "questions": len(session.questions),
        "answers": len(session.answers),
        "average_score": round(avg, 2),
        "strengths": list(
            set(session.strengths)
        ),
        "weaknesses": list(
            set(session.weaknesses)
        )
    }