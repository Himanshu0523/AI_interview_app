import axiosClient from '@/services/api/axiosClient';
export const synthesizeAudio = (text) => axiosClient.post('/speech/synthesize', { text });