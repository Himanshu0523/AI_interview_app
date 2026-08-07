import { reportApi } from '@/services/api/reportApi';

export const getInterviewReport = async (reportId) => {
  try {
    const response = await reportApi.getReportById(reportId);
    return response;
  } catch (error) {
    console.error('Failed to get report:', error);
    throw error;
  }
};

export const getAllReports = async () => {
  try {
    const response = await reportApi.getReports();
    return response;
  } catch (error) {
    console.error('Failed to get reports:', error);
    throw error;
  }
};