import { api } from '../lib/api';

export const authService = {
  register: (payload) =>
    api('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    api('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateProfile: (payload) =>
    api('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  forgotPassword: (payload) =>
    api('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  resetPassword: (payload) =>
    api('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
