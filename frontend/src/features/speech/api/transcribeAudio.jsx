import axiosClient from '@/services/api/axiosClient';
export const transcribeAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.webm');
  return axiosClient.post('/speech/transcribe', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
};