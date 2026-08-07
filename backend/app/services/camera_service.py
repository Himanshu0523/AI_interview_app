import cv2
import mediapipe as mp


class CameraAnalyzer:

    def __init__(self):

        self.face_mesh = (
            mp.solutions.face_mesh.FaceMesh()
        )

    def analyze_frame(self, frame):

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        result = self.face_mesh.process(
            rgb
        )

        return {
            "face_detected":
                result.multi_face_landmarks
                is not None
        }