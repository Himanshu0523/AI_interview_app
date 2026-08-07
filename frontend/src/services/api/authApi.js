// src/services/api/authApi.js
import axiosClient from './axiosClient';
import { API_ROUTES } from '@/constants/apiRoutes';

export const authApi = {
  login: (credentials) => {
    return axiosClient.post(API_ROUTES.AUTH.LOGIN, credentials);
  },

  register: (userData) => {
    return axiosClient.post(API_ROUTES.AUTH.REGISTER, userData);
  },

  logout: () => {
    return axiosClient.post(API_ROUTES.AUTH.LOGOUT);
  },

  refreshToken: () => {
    return axiosClient.post(API_ROUTES.AUTH.REFRESH_TOKEN);
  },
};