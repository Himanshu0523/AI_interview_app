import { interviewApi } from '@/services/api/interviewApi';
export const endInterviewSession = (interviewId) => interviewApi.endInterview(interviewId);