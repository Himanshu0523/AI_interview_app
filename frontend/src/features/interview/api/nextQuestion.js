import { interviewApi } from '@/services/api/interviewApi';
export const getNextQuestion = (interviewId) => interviewApi.getNextQuestion(interviewId);
export const submitAnswer = (interviewId, answer) => interviewApi.submitAnswer(interviewId, answer