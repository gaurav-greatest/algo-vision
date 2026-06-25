import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../services/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await authApi.forgotPassword(email);
    setMessage(res.data.data.message);
    if (res.data.data.devToken) setDevToken(res.data.data.devToken);
  };

  return (
    <div className="mx-auto max-w-md card">
      <h1 className="text-2xl font-bold">Reset password</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" required />
        <button type="submit" className="btn-primary w-full">Send reset link</button>
      </form>
      {message && <p className="mt-4 text-sm text-green-400">{message}</p>}
      {devToken && (
        <p className="mt-2 text-xs text-slate-400">
          Dev token: <Link to={`/reset-password/${devToken}`} className="text-brand-400">{devToken.slice(0, 8)}...</Link>
        </p>
      )}
      <Link to="/login" className="mt-4 inline-block text-sm text-brand-400">Back to login</Link>
    </div>
  );
}
