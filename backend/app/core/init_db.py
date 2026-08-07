from app.core.database import Base
from app.core.database import engine

from app.models.db_interview import Interview

Base.metadata.create_all(
    bind=engine
)