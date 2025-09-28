'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/store/useAuth';
import style from './Page.module.scss';
import { Input } from '@/components/ui/input/Input';
import { ErrorAlert } from '@/components/ui/errorAlert/ErrorAlert';

export default function Page() {
  const { loginUser } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (username.trim().length < 3 || password.trim().length < 3) {
      setError('Minimum 3 characters');
      return;
    }

    try {
      await loginUser(username, password);
      router.push('/');
    } catch {
      setError('Incorrect login or password');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className={style.wrapper}>
        <h1 className={style.login}>Login</h1>

        <Input value={username} onChange={setUsername} placeholder="Username" />
        <Input value={password} onChange={setPassword} placeholder="Password" type="password" />

        <button className={style.loginButton} type="submit">
          Login
        </button>

        {error && <ErrorAlert message={error} />}
      </div>
    </form>
  );
}
