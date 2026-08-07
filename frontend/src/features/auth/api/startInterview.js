import { interviewApi } from '@/services/api/interviewApi';

export const startInterviewSession = async (config) => {
  try {
    const response = await interviewApi.startInterview(config);
    return response;
  } catch (error) {
    console.error('Failed to start interview:', error);
    throw error;
  }
};