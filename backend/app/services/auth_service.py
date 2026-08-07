from jose import jwt

SECRET_KEY = "supersecret"

ALGORITHM = "HS256"


def create_token(user_id):

    return jwt.encode(
        {
            "sub": user_id
        },
        SECRET_KEY,
        algorithm=ALGORITHM
    )