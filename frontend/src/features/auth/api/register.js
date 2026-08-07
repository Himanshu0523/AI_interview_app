import { authApi } from '@/services/api/authApi';
import { tokenManager } from '@/utils/tokenManager';

export const registerUser = async (userData) => {
  const response = await authApi.register(userData);
  if (response.token) {
    tokenManager.setToken(response.token);
    tokenManager.setRefreshToken(response.refreshToken);
    tokenManager.setUser(response.user);
  }
  return response;
};