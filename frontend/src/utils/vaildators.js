// src/utils/validators.js
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validateName = (name) => {
  return name.trim().length >= 2;
};

export const validateResume = (file) => {
  const allowedTypes = ['application/pdf', 'application/msword', 'text/plain'];
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  if (!file) return 'File is required';
  if (!allowedTypes.includes(file.type)) return 'Invalid file type';
  if (file.size > maxSize) return 'File too large (max 5MB)';
  
  return null;
};