import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()


client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def evaluate_answer(question, answer):

    prompt = f"""
    Evaluate interview answer.

    Question:
    {question}

    Answer:
    {answer}

    Return ONLY valid JSON.

    {{
        "score": 8,
        "strengths": [
            "good explanation"
        ],
        "weaknesses": [
            "missing examples"
        ]
    }}
    """

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    content = response.choices[0].message.content

    return json.loads(content)