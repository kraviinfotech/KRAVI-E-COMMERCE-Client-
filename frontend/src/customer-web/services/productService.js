import { api } from '../lib/api';

export const productService = {
  list: (query = '') => api(`/products${query ? `?q=${encodeURIComponent(query)}` : ''}`),
  categories: () => api('/categories'),
};
