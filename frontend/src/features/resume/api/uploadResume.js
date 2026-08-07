import { resumeApi } from '@/services/api/resumeApi';

export const uploadResumeFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('resume', file);
    
    const response = await resumeApi.upload(formData);
    return response;
  } catch (error) {
    console.error('Failed to upload resume:', error);
    throw error;
  }
};