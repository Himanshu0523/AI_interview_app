import subprocess
import uuid


def generate_audio(text):

    filename = (
        f"uploads/{uuid.uuid4()}.wav"
    )

    subprocess.run(
        [
            "piper",
            "--model",
            "en_US-lessac-medium.onnx",
            "--output_file",
            filename
        ],
        input=text.encode()
    )

    return filename