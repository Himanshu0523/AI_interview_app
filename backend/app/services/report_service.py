def generate_report(session):

    total = sum(session.scores)

    average = (
        total / len(session.scores)
        if session.scores
        else 0
    )

    return {
        "session_id": session.session_id,
        "role": session.role,
        "questions_answered": len(
            session.answers
        ),
        "average_score": round(
            average,
            2
        ),
        "evaluations": session.evaluations
    }