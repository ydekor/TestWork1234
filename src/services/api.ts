import axios from 'axios';
import { useAuth } from '@/store/useAuth';

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

api.interceptors.request.use((config) => {
  if (typeof window === 'undefined') return config;

  config.headers = config.headers ?? {};

  const token = useAuth.getState().token;
  if (token) {
    (config.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  } else {
    delete (config.headers as Record<string, string>)['Authorization'];
  }

  return config;
});
