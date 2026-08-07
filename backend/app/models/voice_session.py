from pydantic import BaseModel


class VoiceSession(BaseModel):

    session_id: str

    current_question: str

    score: float = 0