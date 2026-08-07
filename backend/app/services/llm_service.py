import os

from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def generate_question(
    role,
    experience,
    skills,
    previous_questions=None
):
    prompt = f"""
    You are a technical interviewer.

    Role: {role}
    Experience: {experience}
    Skills: {skills}

    Previous Questions:
    {previous_questions}

    Ask ONE new interview question.

    Rules:
    - Do not repeat previous questions
    - Keep question concise
    - Return only the question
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

    return response.choices[0].message.content


def generate_resume_question(skills):

    prompt = f"""
    Candidate Skills:

    {skills}

    Generate ONE interview question
    based on these skills.

    Rules:
    - Ask only one question
    - Return only the question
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

    return response.choices[0].message.content