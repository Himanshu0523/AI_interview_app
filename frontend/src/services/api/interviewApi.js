import axiosClient from './axiosClient';
import { API_ROUTES } from '@/constants/apiRoutes';

export const interviewApi = {
  startInterview: (config) => {
    return axiosClient.post(API_ROUTES.INTERVIEW.START, config);
  },

  getNextQuestion: (interviewId) => {
    return axiosClient.get(API_ROUTES.INTERVIEW.NEXT_QUESTION, {
      params: { interviewId },
    });
  },

  submitAnswer: (interviewId, answer) => {
    return axiosClient.post(API_ROUTES.INTERVIEW.SUBMIT_ANSWER, {
      interviewId,
      answer,
    });
  },

  endInterview: (interviewId) => {
    return axiosClient.post(API_ROUTES.INTERVIEW.END, { interviewId });
  },

  getResults: (interviewId) => {
    return axiosClient.get(API_ROUTES.INTERVIEW.GET_RESULTS, {
      params: { interviewId },
    });
  },
};