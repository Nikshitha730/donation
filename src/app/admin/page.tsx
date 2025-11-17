"use client";
import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { sendEmailToAdmin } from '@/lib/email';
import { useTranslation } from 'react-i18next';

type Donor = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  bloodGroup: string;
  organs: string[];
  city?: string;
  state?: string;
  district?: string;
};

type Receiver = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  bloodGroup: string;
  neededOrgans: string[];
  city?: string;
  state?: string;
  district?: string;
};

export default function AdminDashboard() {
  const router = useRouter();
  const { t } = useTranslation();
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [receivers, setReceivers] = useState<Receiver[]>([]);
  const [tab, setTab] = useState<'donors' | 'receivers'>('donors');
  const [filters, setFilters] = useState({
    bloodGroup: '',
    organ: '',
    location: '',
  });
  const [testSending, setTestSending] = useState(false);
  const [testMsg, setTestMsg] = useState<string | null>(null);

  const allowed = useMemo(() => (process.env.NEXT_PUBLIC_ADMIN_ALLOWED_EMAILS || '')
    .split(',').map(s => s.trim().toLowerCase()).filter(Boolean), []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      const isAllowed = !!user && (allowed.length === 0 || allowed.includes(user.email?.toLowerCase() || ''));
      setAuthed(isAllowed);
      setReady(true);
      if (!isAllowed) return;
      // load data
      const donorsSnap = await getDocs(collection(db, 'donors'));
      const d = donorsSnap.docs.map((docx) => ({ id: docx.id, ...docx.data() })) as any[];
      setDonors(d as Donor[]);
      const receiversSnap = await getDocs(collection(db, 'receivers'));
      const r = receiversSnap.docs.map((docx) => ({ id: docx.id, ...docx.data() })) as any[];
      setReceivers(r as Receiver[]);
    });
    return () => unsub();
  }, [allowed]);

  const filteredDonors = donors.filter((x) => {
    const bg = !filters.bloodGroup || x.bloodGroup === filters.bloodGroup;
    const og = !filters.organ || (x.organs || []).includes(filters.organ);
    const loc = !filters.location || [x.city, x.state, x.district].join(' ').toLowerCase().includes(filters.location.toLowerCase());
    return bg && og && loc;
  });
  const filteredReceivers = receivers.filter((x) => {
    const bg = !filters.bloodGroup || x.bloodGroup === filters.bloodGroup;
    const og = !filters.organ || (x.neededOrgans || []).includes(filters.organ);
    const loc = !filters.location || [x.city, x.state, x.district].join(' ').toLowerCase().includes(filters.location.toLowerCase());
    return bg && og && loc;
  });

  const bloodGroups = ['A+','A-','B+','B-','O+','O-','AB+','AB-'];
  const organOptions = ['heart','kidney','liver','eyes'];

  const onDelete = async (type: 'donors'|'receivers', id: string) => {
    if (!confirm('Delete this record?')) return;
    await deleteDoc(doc(db, type, id));
    if (type === 'donors') setDonors((arr) => arr.filter((x) => x.id !== id));
    else setReceivers((arr) => arr.filter((x) => x.id !== id));
  };

  const logout = async () => {
    await signOut(auth);
    router.push('/admin/login');
  };

  const sendTestEmail = async () => {
    setTestMsg(null);
    setTestSending(true);
    try {
      const adminEmail = auth.currentUser?.email || (process.env.NEXT_PUBLIC_ADMIN_EMAIL as string) || '';
      await sendEmailToAdmin({
        adminEmail,
        hospitalName: '',
        userType: 'Donor',
        name: 'Test User',
        email: 'test@example.com',
        phone: '9999999999',
        bloodGroup: 'O+',
        organs: 'eyes',
        location: 'TestCity, TestState, TestDistrict',
      });
      setTestMsg('Test email sent to admin successfully.');
    } catch (e: any) {
      setTestMsg(`Test email failed: ${e?.message || String(e)}`);
    } finally {
      setTestSending(false);
    }
  };

  if (!ready) return <div>Loading...</div>;
  if (!authed) return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm max-w-lg">
      <h1 className="text-xl font-semibold mb-2">{t('admin.dashboard')}</h1>
      <p className="text-sm text-zinc-600">{t('admin.loginTitle')}</p>
      <button onClick={() => router.push('/admin/login')} className="mt-4 rounded bg-red-600 text-white px-4 py-2 hover:bg-red-700">{t('admin.login')}</button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page hero background (light gray with subtle purple accent) */}
      <section className="relative overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-br from-[#f5f5f5] to-[#e6e6ff]">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 12% 18%, #fff 0, transparent 35%), radial-gradient(circle at 85% 0%, #fff 0, transparent 35%)'}} />
        <div className="relative p-6 md:p-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-rose-600 bg-clip-text text-transparent">{t('admin.dashboard')}</h1>
            <div className="flex items-center gap-3">
              <button onClick={sendTestEmail} disabled={testSending} className="rounded-xl border border-zinc-300 px-4 py-2 hover:bg-white/60 disabled:opacity-60">{t('admin.sendTestEmail')}</button>
              <button onClick={logout} className="rounded-xl border border-red-600 text-red-700 px-4 py-2 hover:bg-red-50">{t('admin.logout')}</button>
            </div>
          </div>
          {testMsg && (
            <div className={`mt-3 text-sm ${testMsg.startsWith('Test email sent') ? 'text-green-700 bg-green-50 border border-green-200' : 'text-red-600'} rounded p-3`}>{testMsg}</div>
          )}
          {/* Summary cards */}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white/70 backdrop-blur border border-purple-100 p-4 shadow-sm">
              <div className="text-xs text-zinc-500">{t('admin.totalDonors')}</div>
              <div className="mt-1 text-2xl font-semibold">{donors.length} <span className="ml-1">💉</span></div>
            </div>
            <div className="rounded-xl bg-white/70 backdrop-blur border border-purple-100 p-4 shadow-sm">
              <div className="text-xs text-zinc-500">{t('admin.totalReceivers')}</div>
              <div className="mt-1 text-2xl font-semibold">{receivers.length} <span className="ml-1">💗</span></div>
            </div>
            <div className="rounded-xl bg-white/70 backdrop-blur border border-purple-100 p-4 shadow-sm">
              <div className="text-xs text-zinc-500">{t('admin.newRequests')}</div>
              <div className="mt-1 text-2xl font-semibold">{(receivers.filter(r=>true).length + donors.filter(d=>true).length) || 0} <span className="ml-1">🕊️</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl p-4 shadow-lg ring-1 ring-white/10 bg-gradient-to-br from-[#1f1c2c] to-[#4b3f63] text-white">
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-white/90">{t('admin.blood')}</label>
            <select value={filters.bloodGroup} onChange={(e)=>setFilters(f=>({...f,bloodGroup:e.target.value}))} className="rounded px-2 py-1 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-purple-400 transition shadow hover:shadow-md">
              <option value="">{t('admin.all')}</option>
              {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/90">{t('admin.organs')}</label>
            <select value={filters.organ} onChange={(e)=>setFilters(f=>({...f,organ:e.target.value}))} className="rounded px-2 py-1 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-purple-400 transition shadow hover:shadow-md">
              <option value="">{t('admin.all')}</option>
              {organOptions.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/90">{t('admin.location')}</label>
            <input value={filters.location} onChange={(e)=>setFilters(f=>({...f,location:e.target.value}))} placeholder={t('admin.location') as string} className="rounded px-2 py-1 bg-white/90 text-zinc-900 outline-none ring-2 ring-transparent focus:ring-purple-400 transition shadow hover:shadow-md" />
          </div>
          <button onClick={()=>setFilters({bloodGroup:'',organ:'',location:''})} className="ml-auto rounded-xl border border-white/20 px-3 py-1 hover:bg-white/10">{t('admin.reset')}</button>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={()=>setTab('donors')} className={`px-4 py-2 rounded ${tab==='donors'?'bg-red-600 text-white':'border border-red-600 text-red-700 hover:bg-red-50'}`}>{t('admin.donors')}</button>
        <button onClick={()=>setTab('receivers')} className={`px-4 py-2 rounded ${tab==='receivers'?'bg-red-600 text-white':'border border-red-600 text-red-700 hover:bg-red-50'}`}>{t('admin.receivers')}</button>
      </div>

      {tab==='donors' ? (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead className="bg-zinc-50">
              <tr className="text-left">
                <th className="p-3">{t('admin.name')}</th>
                <th className="p-3">{t('admin.email')}</th>
                <th className="p-3">{t('admin.phone')}</th>
                <th className="p-3">{t('admin.blood')}</th>
                <th className="p-3">{t('admin.organs')}</th>
                <th className="p-3">{t('admin.location')}</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody className="[&_tr:nth-child(even)]:bg-zinc-50/60">
              {filteredDonors.map((d)=> (
                <tr key={d.id} className="border-t">
                  <td className="p-3">{d.fullName}</td>
                  <td className="p-3">{d.email}</td>
                  <td className="p-3">{d.phone}</td>
                  <td className="p-3">{d.bloodGroup}</td>
                  <td className="p-3">{(d.organs||[]).join(', ')}</td>
                  <td className="p-3">{[d.city,d.state,d.district].filter(Boolean).join(', ')}</td>
                  <td className="p-3 text-right">
                    <button onClick={()=>onDelete('donors', d.id)} className="text-red-600 hover:underline">{t('admin.delete')}</button>
                  </td>
                </tr>
              ))}
              {filteredDonors.length===0 && (
                <tr><td className="p-6 text-zinc-500 text-center" colSpan={7}>{t('admin.noRecords')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead className="bg-zinc-50">
              <tr className="text-left">
                <th className="p-3">{t('admin.name')}</th>
                <th className="p-3">{t('admin.email')}</th>
                <th className="p-3">{t('admin.phone')}</th>
                <th className="p-3">{t('admin.blood')}</th>
                <th className="p-3">{t('admin.needs')}</th>
                <th className="p-3">{t('admin.location')}</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody className="[&_tr:nth-child(even)]:bg-zinc-50/60">
              {filteredReceivers.map((r)=> (
                <tr key={r.id} className="border-t">
                  <td className="p-3">{r.fullName}</td>
                  <td className="p-3">{r.email}</td>
                  <td className="p-3">{r.phone}</td>
                  <td className="p-3">{r.bloodGroup}</td>
                  <td className="p-3">{(r.neededOrgans||[]).join(', ')}</td>
                  <td className="p-3">{[r.city,r.state,r.district].filter(Boolean).join(', ')}</td>
                  <td className="p-3 text-right">
                    <button onClick={()=>onDelete('receivers', r.id)} className="text-red-600 hover:underline">{t('admin.delete')}</button>
                  </td>
                </tr>
              ))}
              {filteredReceivers.length===0 && (
                <tr><td className="p-6 text-zinc-500 text-center" colSpan={7}>{t('admin.noRecords')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
