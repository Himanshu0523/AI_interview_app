import { authApi } from '@/services/api/authApi';
import { tokenManager } from '@/utils/tokenManager';

export const logoutUser = async () => {
  try { await authApi.logout(); } catch {}
  tokenManager.clearAll();
  window.location.href = '/login';
};