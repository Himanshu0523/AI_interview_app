from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

router = APIRouter()


@router.post("/analyze")
async def analyze(
    image: UploadFile = File(...)
):

    return {
        "status": "success"
    }