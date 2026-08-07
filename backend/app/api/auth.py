from fastapi import APIRouter

router = APIRouter()


def create_token(username: str) -> str:
    """Minimal token creator for demo purposes."""
    # In real application replace with proper JWT or secure token generation
    return f"demo-token-for:{username}"


@router.post("/login")
def login():

    token = create_token(
        "demo_user"
    )

    return {
        "access_token": token
    }