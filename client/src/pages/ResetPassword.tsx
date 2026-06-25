import { FormEvent, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { authApi } from '../services/authService';

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await authApi.resetPassword(token!, password);
    setMessage('Password reset successful. Redirecting...');
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="mx-auto max-w-md card">
      <h1 className="text-2xl font-bold">Set new password</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" required minLength={8} />
        <button type="submit" className="btn-primary w-full">Reset password</button>
      </form>
      {message && <p className="mt-4 text-sm text-green-400">{message}</p>}
    </div>
  );
}
