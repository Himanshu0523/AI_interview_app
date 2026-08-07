from pydantic import BaseModel


class InterviewReport(BaseModel):
    session_id: str
    total_questions: int
    average_score: float
    strengths: list[str]
    weaknesses: list[str]