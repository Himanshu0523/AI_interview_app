from fastapi import APIRouter
from uuid import uuid4

from app.schemas.interview import (
    InterviewRequest,
    AnswerRequest
)

from app.models.interview import (
    InterviewSession
)

from app.core.session_store import (
    sessions
)

from app.services.llm_service import (
    generate_question
)

from app.services.evaluator import (
    evaluate_answer
)

from app.services.llm_service import (
    generate_resume_question
)

router = APIRouter()


@router.post("/start")
def start_interview(request: InterviewRequest):

    session_id = str(uuid4())

    first_question = generate_question(
        request.role,
        request.experience,
        request.skills
    )

    session = InterviewSession(
        session_id=session_id,
        role=request.role,
        experience=request.experience,
        skills=request.skills,
        questions=[first_question]
    )

    sessions[session_id] = session

    return {
        "session_id": session_id,
        "question": first_question
    }

@router.post("/next")
def next_question(request: AnswerRequest):

    session = sessions.get(request.session_id)

    if not session:
        return {
            "error": "Session not found"
        }

    last_question = session.questions[-1]

    result = evaluate_answer(
        last_question,
        request.answer
    )

    session.answers.append(request.answer)

    session.scores.append(
        result["score"]
    )

    session.strengths.extend(
        result["strengths"]
    )

    session.weaknesses.extend(
        result["weaknesses"]
    )

    question = generate_question(
        session.role,
        session.experience,
        session.skills,
        session.questions
    )

    session.questions.append(question)

    return {
        "score": result["score"],
        "question": question
    }
    
@router.post("/resume-start")
def resume_interview(
    skills: list[str]
):

    question = generate_resume_question(
        skills
    )

    return {
        "question": question
    }