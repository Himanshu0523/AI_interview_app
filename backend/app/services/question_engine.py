"""
Question Engine Service
"""

class QuestionEngineService:
    def __init__(self):
        pass
    
    async def generate_questions(self, job_position: str, level: str) -> list:
        """Generate interview questions based on job position and level"""
        pass
    
    async def get_next_question(self, interview_id: str) -> dict:
        """Get next question for interview"""
        pass
