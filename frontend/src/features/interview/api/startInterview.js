import { interviewApi } from '@/services/api/interviewApi';
export const startInterviewSession = (config) => interviewApi.startInterview(config);