from fastapi import APIRouter
from fastapi import WebSocket

router = APIRouter()


@router.websocket("/voice")
async def voice_interview(
    websocket: WebSocket
):

    await websocket.accept()

    while True:

        data = await websocket.receive_text()

        await websocket.send_text(
            f"Received: {data}"
        )