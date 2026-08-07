from sqlalchemy import Column
from sqlalchemy import String
from sqlalchemy import Integer
from sqlalchemy import Float

from app.core.database import Base


class Interview(Base):

    __tablename__ = "interviews"

    session_id = Column(
        String,
        primary_key=True
    )

    role = Column(String)

    experience = Column(String)

    total_questions = Column(Integer)

    average_score = Column(Float)