
import axiosClient from './axiosClient';
import { API_ROUTES } from '@/constants/apiRoutes';

export const resumeApi = {
  upload: (formData) => {
    return axiosClient.post(API_ROUTES.RESUME.UPLOAD, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  analyze: (resumeId) => {
    return axiosClient.post(API_ROUTES.RESUME.ANALYZE, { resumeId });
  },

  getResume: () => {
    return axiosClient.get(API_ROUTES.RESUME.GET);
  },
};