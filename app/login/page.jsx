'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Login berhasil');
      router.push('/admin/catalog');
    } else {
      setMessage(data.message || 'Login gagal');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-white/15 border border-white/10 shadow-md rounded-lg p-6 w-80"
      >
        <h1 className="text-xl font-bold mb-4">Login Admin</h1>
        {message && (
          <p
            className={`p-1 ${
              message.toLowerCase() === 'login berhasil' ? 'bg-green-500/50' : 'bg-red-500/50'
            }  rounded mb-4`}
          >
            {message}
          </p>
        )}
        <input
          type="text"
          placeholder="Username"
          className="w-full border border-white/10 p-2 mb-3 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border border-white/10 p-2 mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
}
