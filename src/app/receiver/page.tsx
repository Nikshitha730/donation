"use client";
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { auth, db } from '@/lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { sendDynamicEmail } from '@/lib/email';

export default function ReceiverPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    bloodGroup: '',
    neededOrgans: [] as string[],
    hospitalName: '',
    city: '',
    state: '',
    district: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  const organsOptions = [
    { key: 'heart', label: t('forms.organsOptions.heart') },
    { key: 'kidney', label: t('forms.organsOptions.kidney') },
    { key: 'liver', label: t('forms.organsOptions.liver') },
    { key: 'eyes', label: t('forms.organsOptions.eyes') },
  ];
  const bloodGroups = ['A+','A-','B+','B-','O+','O-','AB+','AB-'];

  const toggleOrgan = (key: string) => {
    setForm((f) => ({
      ...f,
      neededOrgans: f.neededOrgans.includes(key) ? f.neededOrgans.filter(o => o !== key) : [...f.neededOrgans, key],
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setEmailSent(false);
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const adminId = auth.currentUser?.uid || 'public';
      const ref = collection(db, 'hospitals', adminId, 'receivers');
      await addDoc(ref, payload);
      let emailFailed: string | null = null;
      try {
        const location = [form.city, form.state, form.district].filter(Boolean).join(', ');
        // 1) Thank-you to receiver
        await sendDynamicEmail({
          toEmail: form.email,
          title: 'Thank You for Registering',
          role: 'receiver',
          name: form.fullName,
          email: form.email,
          phone: form.phone,
          bloodgroup: form.bloodGroup,
          organs: form.neededOrgans.join(', '),
          location,
        });

        // 2) Notify all admins from env list
        const adminList = (process.env.NEXT_PUBLIC_ADMIN_ALLOWED_EMAILS || '')
          .split(',')
          .map(s => s.trim())
          .filter(Boolean);
        await Promise.allSettled(adminList.map(adminEmail =>
          sendDynamicEmail({
            toEmail: adminEmail,
            title: 'New Receiver Registration',
            role: 'admin',
            name: form.fullName,
            email: form.email,
            phone: form.phone,
            bloodgroup: form.bloodGroup,
            organs: form.neededOrgans.join(', '),
            location,
          })
        ));
      } catch (e: any) {
        emailFailed = e?.message || 'Email notification failed';
      }
      // Log email notification result
      try {
        await addDoc(collection(db, 'emailLogs'), {
          kind: 'registration',
          role: 'receiver',
          name: form.fullName,
          email: form.email,
          to: process.env.NEXT_PUBLIC_ADMIN_NOTIFY_EMAIL || process.env.NEXT_PUBLIC_ADMIN_EMAIL || process.env.ADMIN_EMAIL || '',
          success: !emailFailed,
          error: emailFailed || null,
          createdAt: serverTimestamp(),
        });
      } catch { /* no-op */ }
      const ok = !emailFailed;
      setEmailSent(ok);
      setMessage(ok ? 'Submitted successfully. We will contact you soon.' : `Submitted. Email notice failed: ${emailFailed}`);
      setForm({ fullName: '', phone: '', email: '', bloodGroup: '', neededOrgans: [], hospitalName: '', city: '', state: '', district: '' });
    } catch (err: any) {
      const details = err?.message || String(err);
      setMessage(`Submission failed: ${details}`);
    } finally {
      setSubmitting(false);
    }
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Page hero background (light blue gradient) */}
      <section className="relative mb-6 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#b3d9ff] to-[#3399ff] text-white">
        <div className="absolute inset-0 opacity-15" style={{backgroundImage:'radial-gradient(circle at 10% 20%, #fff 0, transparent 35%), radial-gradient(circle at 90% 0%, #fff 0, transparent 35%)'}} />
        <div className="relative p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-extrabold drop-shadow-sm">{t('receiver.heroTitle')}</h1>
          <p className="mt-2 text-white/90">{t('home.about')}</p>
          {/* Heartbeat icon */}
          <div className="mt-4 inline-flex items-center gap-2 text-white/95">
            <span className="inline-block text-xl animate-[beat_1.2s_ease-in-out_infinite]">💓</span>
            <span>{t('receiver.heroTagline')}</span>
          </div>
        </div>
      </section>
      <form onSubmit={onSubmit} className="rounded-2xl p-6 md:p-7 shadow-lg ring-1 ring-white/10 space-y-8 bg-gradient-to-br from-[#1f1c2c] to-[#3b3f6b] text-white">
        <div className="text-sm font-semibold text-white/90 drop-shadow">Basic details 💗</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.fullName')} ❤️</label>
            <input name="fullName" value={form.fullName} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.email')} ✉️</label>
            <input type="email" name="email" value={form.email} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.hospitalName')} 🏥</label>
            <input name="hospitalName" value={form.hospitalName} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.phone')} 📞</label>
            <input name="phone" value={form.phone} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.bloodGroup')} 🩸</label>
            <select name="bloodGroup" value={form.bloodGroup} onChange={(e)=>setForm((f)=>({...f,bloodGroup:e.target.value}))} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required>
              <option value="" disabled>--</option>
              {bloodGroups.map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="h-0.5 bg-gradient-to-r from-sky-400/50 via-blue-300/50 to-cyan-300/50 rounded-full" />
        <div>
          <div className="text-sm font-semibold text-white/90 mb-2">{t('forms.organs')} 🫀</div>
          <div className="block text-sm font-medium text-white/80 mb-2">{t('forms.organs')}</div>
          <div className="flex flex-wrap gap-3">
            {organsOptions.map((opt) => {
              const selected = form.neededOrgans.includes(opt.key);
              return (
                <label key={opt.key} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 cursor-pointer transition border ${selected ? 'bg-blue-200 text-blue-900 border-blue-300 shadow-sm' : 'bg-white/85 text-zinc-900 border-zinc-300 hover:border-blue-300 hover:bg-blue-50'}`}>
                  <input className="accent-blue-600" type="checkbox" checked={selected} onChange={() => toggleOrgan(opt.key)} />
                  <span className="text-sm">{opt.label}</span>
                </label>
              );
            })}
          </div>
        </div>
        <div className="h-0.5 bg-gradient-to-r from-sky-400/50 via-blue-300/50 to-cyan-300/50 rounded-full" />
        <div className="text-sm font-semibold text-white/90">Location 📍</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.city')}</label>
            <input name="city" value={form.city} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.state')}</label>
            <input name="state" value={form.state} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t('forms.district')}</label>
            <input name="district" value={form.district} onChange={onChange} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-blue-400 transition shadow hover:shadow-md" />
          </div>
        </div>
        {message && (
          <div className={`text-sm ${emailSent ? 'text-green-700 bg-green-50 border border-green-200' : 'text-red-600 bg-red-50 border border-red-200'} rounded p-3`}>
            {emailSent && <span className="font-medium">Email notification sent to admin. </span>}
            {message}
          </div>
        )}
        <div className="hidden sm:flex justify-end">
          <button disabled={submitting} type="submit" className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white px-6 py-2.5 hover:brightness-105 shadow-sm disabled:opacity-60 transition">
            {t('forms.submit')}
          </button>
        </div>
      </form>
      <div className="fixed bottom-3 left-0 right-0 sm:hidden px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-blue-200 bg-white/90 backdrop-blur p-2 shadow-md">
          <button disabled={submitting} onClick={onSubmit as any} className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white py-2.5 font-medium disabled:opacity-60">
            {t('forms.submit')}
          </button>
        </div>
      </div>
      <style jsx>{`
        @keyframes beat { 0%{transform:scale(1)} 25%{transform:scale(1.1)} 50%{transform:scale(1)} 75%{transform:scale(1.1)} 100%{transform:scale(1)} }
      `}</style>
    </div>
  );
}
