import React, { useState } from 'react';
import api from '../../services/api';
import { login } from '../../services/auth';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await api.post('/auth/login', { username, password });
      const token = res.data.token;
      login(token);
      navigate('/admin/dashboard');
    } catch (error) {
      setErr(error.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h3 className="text-lg font-semibold mb-4">Admin Login</h3>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-300">Username</label>
          <input value={username} onChange={e => setUsername(e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded" />
        </div>
        <div>
          <label className="block text-sm text-gray-300">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded" />
        </div>

        {err && <div className="text-red-400 text-sm">{err}</div>}

        <div>
          <button type="submit" className="px-4 py-2 bg-white text-black rounded">Sign in</button>
        </div>
      </form>
    </div>
  );
}