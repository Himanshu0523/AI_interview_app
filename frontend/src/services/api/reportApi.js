import axiosClient from './axiosClient';
import { API_ROUTES } from '@/constants/apiRoutes';

export const reportApi = {
  getReports: () => {
    return axiosClient.get(API_ROUTES.REPORT.GET);
  },

  getReportById: (id) => {
    return axiosClient.get(API_ROUTES.REPORT.GET_BY_ID.replace(':id', id));
  },
};