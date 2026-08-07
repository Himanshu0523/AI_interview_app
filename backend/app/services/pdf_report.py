from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)


def generate_report(
    report_data,
    output_file
):

    doc = SimpleDocTemplate(
        output_file
    )

    styles = getSampleStyleSheet()

    content = [
        Paragraph(
            f"Score: {report_data['score']}",
            styles["Normal"]
        )
    ]

    doc.build(content)