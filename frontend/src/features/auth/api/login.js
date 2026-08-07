import { authApi } from '@/services/api/authApi';
import { tokenManager } from '@/utils/tokenManager';

export const loginUser = async (credentials) => {
  const response = await authApi.login(credentials);
  if (response.token) {
    tokenManager.setToken(response.token);
    tokenManager.setRefreshToken(response.refreshToken);
    tokenManager.setUser(response.user);
  }
  return response;
};