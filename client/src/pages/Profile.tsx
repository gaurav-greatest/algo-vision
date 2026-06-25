import { FormEvent, useState } from 'react';
import { authApi } from '../services/authService';
import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [message, setMessage] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const updateProfile = async (e: FormEvent) => {
    e.preventDefault();
    await authApi.updateProfile({ name });
    setMessage('Profile updated');
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    await authApi.changePassword({ currentPassword, newPassword });
    setMessage('Password changed — please log in again');
    setCurrentPassword('');
    setNewPassword('');
  };

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
      {message && <p className="text-sm text-green-400">{message}</p>}

      <form onSubmit={updateProfile} className="card space-y-4">
        <h3 className="font-semibold">Profile</h3>
        <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
        <p className="text-sm text-slate-500">{user?.email}</p>
        <button type="submit" className="btn-primary">Save profile</button>
      </form>

      <form onSubmit={changePassword} className="card space-y-4">
        <h3 className="font-semibold">Change password</h3>
        <input type="password" placeholder="Current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input" />
        <input type="password" placeholder="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input" minLength={8} />
        <button type="submit" className="btn-primary">Update password</button>
      </form>
    </div>
  );
}
