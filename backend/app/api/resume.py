from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

import os

from app.services.resume_service import (
    extract_resume_text
)

from app.services.skill_extractor import (
    extract_skills
)

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...)
):

    file_path = (
        f"{UPLOAD_DIR}/{file.filename}"
    )

    with open(
        file_path,
        "wb"
    ) as buffer:
        buffer.write(
            await file.read()
        )

    text = extract_resume_text(
        file_path
    )

    skills = extract_skills(
        text
    )

    return {
        "filename": file.filename,
        "skills": skills["skills"]
    }