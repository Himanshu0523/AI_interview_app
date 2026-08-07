from pydantic import BaseModel
from typing import List


class InterviewSession(BaseModel):

    session_id: str

    role: str

    experience: str

    skills: List[str]

    questions: List[str] = []

    answers: List[str] = []

    scores: List[int] = []

    strengths: List[str] = []

    weaknesses: List[str] = []