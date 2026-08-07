// src/constants/appConfig.js
export const APP_CONFIG = {
  APP_NAME: 'AI Interview Platform',
  APP_VERSION: '1.0.0',
  MAX_ANSWER_LENGTH: 5000,
  INTERVIEW_TIMEOUT: 3600, // 1 hour in seconds
  CAMERA_SETTINGS: {
    width: 640,
    height: 480,
    facingMode: 'user',
  },
  FOCUS_THRESHOLD: 80,
  POSE_CHECK_INTERVAL: 3000,
  SUPPORTED_LANGUAGES: ['JavaScript', 'Python', 'React', 'System Design'],
  DIFFICULTY_LEVELS: ['Easy', 'Medium', 'Hard'],
};