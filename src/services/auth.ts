import { api } from './api';

export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  accessToken: string;
  refreshToken: string;
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  // const res = await api.post<LoginResponse>(
  //   "/auth/login",
  //   { username, password },
  //   { headers: { "Content-Type": "application/json" } }
  // );
  const res = await api.post<LoginResponse>(
    '/auth/login',
    {
      username: 'oliviaw',
      password: 'oliviawpass',
    },
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );
  return res.data;
}

export async function logoutRequest(): Promise<void> {
  try {
    // withCredentials чтобы включить куки, если что-то ставилось
    await api.post('/auth/logout', {}, { withCredentials: true });
  } catch (err) {
    console.warn('Logout request failed (maybe unsupported by DummyJSON):', err);
  }
}
