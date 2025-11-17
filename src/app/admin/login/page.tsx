"use client";
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

export default function AdminLoginPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  const allowed = (process.env.NEXT_PUBLIC_ADMIN_ALLOWED_EMAILS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const proceedIfAllowed = () => {
    return allowed.length === 0 || allowed.includes(email.toLowerCase());
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!proceedIfAllowed()) {
      setMessage('This email is not authorized.');
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/admin');
    } catch (err: any) {
      setMessage(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const onCreateAdmin = async () => {
    setMessage(null);
    if (!proceedIfAllowed()) {
      setMessage('This email is not authorized.');
      return;
    }
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push('/admin');
    } catch (err: any) {
      setMessage(err?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm">
      <h1 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-purple-700 to-rose-600 bg-clip-text text-transparent drop-shadow">{t('admin.loginTitle')} ⚙️</h1>
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl p-6 shadow-lg ring-1 ring-white/10 bg-gradient-to-br from-[#1f1c2c] to-[#4b3f63] text-white">
        <div>
          <label className="block text-sm font-semibold text-white/90 mb-1">{t('admin.email')} ✉️</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-purple-400 transition shadow hover:shadow-md" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white/90 mb-1">{t('admin.password')} 🔒</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-purple-400 transition shadow hover:shadow-md" required />
        </div>
        {message && (<div className="text-sm text-red-300">{message}</div>)}
        <div className="flex gap-3">
          <button disabled={loading} type="submit" className="rounded-xl bg-gradient-to-r from-purple-600 via-rose-600 to-amber-500 text-white px-4 py-2 hover:brightness-110 hover:shadow-md hover:scale-[1.01] disabled:opacity-60 transition-transform">
            {t('admin.login')}
          </button>
          <button disabled={loading} type="button" onClick={onCreateAdmin} className="rounded-xl border border-white/20 text-white px-4 py-2 hover:bg-white/10 disabled:opacity-60">
            Create admin
          </button>
        </div>
      </form>
    </div>
  );
}
