from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

from app.services.stt_service import (
    transcribe
)

router = APIRouter()


@router.post("/transcribe")
async def speech_to_text(
    audio: UploadFile = File(...)
):

    path = f"uploads/{audio.filename}"

    with open(path, "wb") as f:
        f.write(
            await audio.read()
        )

    text = transcribe(path)

    return {
        "text": text
    }