"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { sendEmailToAdmin } from "@/lib/email";

export default function Home() {
  const { t } = useTranslation();
  const points = t("home.whyDonatePoints", { returnObjects: true }) as string[];
  const steps = t("home.howSteps", { returnObjects: true }) as string[];
  const statsLabels = t("home_extras.statsLabels", { returnObjects: true }) as string[];
  const aboutBullets = t("home_extras.aboutBullets", { returnObjects: true }) as string[];
  const [contact, setContact] = useState({ fullName: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [contactMsg, setContactMsg] = useState<string | null>(null);
  const [contactOk, setContactOk] = useState(false);

  const testimonials = [
    { name: "Asha", quote: "Registering as a donor took minutes and made me feel part of something bigger.", roleKey: "donor" },
    { name: "Rahul", quote: "This platform connected us to hope when we needed it the most.", roleKey: "receiverFamily" },
    { name: "Neha", quote: "Clear steps, secure, and compassionate.", roleKey: "volunteer" },
  ];

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setContactMsg(null);
    setContactOk(false);
    try {
      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "";
      if (!adminEmail) throw new Error("Missing NEXT_PUBLIC_ADMIN_EMAIL for contact routing");
      await sendEmailToAdmin({
        adminEmail,
        hospitalName: "Website",
        userType: "Receiver",
        name: contact.fullName,
        email: contact.email,
        phone: "",
        bloodGroup: "",
        organs: contact.message,
        location: "",
      });
      setContactOk(true);
      setContactMsg("Message sent. We will get back to you soon.");
      setContact({ fullName: "", email: "", message: "" });
    } catch (e: any) {
      setContactMsg(e?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };
  return (
    <div className="space-y-14 fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-br from-red-600 via-rose-500 to-amber-400 text-white">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 20%, #fff 0, transparent 40%), radial-gradient(circle at 80% 0%, #fff 0, transparent 40%)'}} />
        <div className="relative p-8 md:p-14">
          <div className="inline-flex items-center gap-2 text-sm md:text-base bg-white/10 rounded-full px-3 py-1 shadow-sm">{t("home.heroPill")}</div>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-sm">
            {t("home.title")} 
          </h1>
          <p className="mt-3 md:mt-4 max-w-2xl text-white/90 text-base md:text-lg">
            {t("home.about")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/donor" className="inline-flex items-center rounded-lg bg-white px-5 py-2.5 text-red-700 font-medium hover:bg-rose-50 shadow-sm transition-transform hover:scale-[1.02]">
              {t("home.donorBtn")} 💉
            </Link>
            <Link href="/receiver" className="inline-flex items-center rounded-lg border border-white/80 px-5 py-2.5 text-white font-medium hover:bg-white/10 transition-transform hover:scale-[1.02]">
              {t("home.receiverBtn")} 🤝
            </Link>
          </div>
          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { n: '8+', l: statsLabels?.[0] || '', i: '🫀' },
              { n: '100%', l: statsLabels?.[1] || '', i: '🔒' },
              { n: '24/7', l: statsLabels?.[2] || '', i: '⏰' },
              { n: '4', l: statsLabels?.[3] || '', i: '🌐' },
            ].map((s)=> (
              <div key={s.l} className="rounded-xl bg-white/10 backdrop-blur p-4 hover:brightness-110 transition">
                <div className="text-2xl font-bold">{s.n}</div>
                <div className="text-sm text-white/90 flex items-center justify-center gap-1">{s.i} {s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why donate - feature cards */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">{t("home.whyDonateTitle")}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.isArray(points) && points.map((p, i) => {
            const icons = ['❤️','🫀','🤝'];
            return (
            <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow hover-glow">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 text-red-700">{icons[i % icons.length]}</div>
              <p className="text-zinc-700">{p}</p>
            </div>
          );})}
        </div>
      </section>

      {/* About + How it works */}
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div className="order-2 md:order-1">
          <h3 className="text-xl font-semibold text-zinc-900">{t("home.aboutTitle")}</h3>
          <p className="mt-2 text-zinc-700">{t("home.about")}</p>
          <ul className="mt-4 space-y-2 text-zinc-700">
            {Array.isArray(aboutBullets) && aboutBullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2"><span className="mt-1 text-red-600">•</span> {b}</li>
            ))}
          </ul>
        </div>
        <div className="order-1 md:order-2">
          <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-amber-50 p-6">
            <h4 className="text-lg font-semibold text-red-700">{t("home.howTitle")}</h4>
            <ol className="mt-3 space-y-3 text-zinc-700">
              {Array.isArray(steps) && steps.map((s, i) => (
                <li key={i}><span className="font-medium text-red-700">{i+1}.</span> {s}</li>
              ))}
            </ol>
            <div className="mt-5 flex gap-3">
              <Link href="/donor" className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700">{t("home.donorBtn")}</Link>
              <Link href="/receiver" className="rounded-lg border border-red-600 px-4 py-2 text-red-700 hover:bg-red-50">{t("home.receiverBtn")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">{t("home.testimonialsTitle")}</h2>
        <div className="mt-6 relative overflow-hidden">
          <div className="flex gap-4 animate-[slide_18s_linear_infinite] hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((tst, i) => (
              <div key={i} className="min-w-[260px] max-w-sm flex-1 rounded-2xl border border-zinc-200 bg-white/70 backdrop-blur p-5 shadow-sm">
                <div className="text-zinc-800">“{tst.quote}”</div>
                <div className="mt-3 text-sm text-zinc-600">— {tst.name}, <span className="text-zinc-500">{t('home.testimonialRoles.' + tst.roleKey as any)}</span></div>
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          @keyframes slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        `}</style>
      </section>

      {/* Contact */}
      <section className="rounded-2xl p-6 md:p-7 shadow-lg ring-1 ring-white/10 bg-gradient-to-br from-[#1f1c2c] to-[#5c4b70] text-white">
        <h2 className="text-2xl md:text-3xl font-bold drop-shadow">{t("home.contactTitle")} ❤️</h2>
        <p className="text-white/90 mt-1">{t("home.contactSubtitle")}</p>
        <form onSubmit={submitContact} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t("forms.fullName")} 🧍</label>
            <input value={contact.fullName} onChange={(e)=>setContact(c=>({...c, fullName:e.target.value}))} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-red-400 transition shadow hover:shadow-md" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/90 mb-1">{t("forms.email")} ✉️</label>
            <input type="email" value={contact.email} onChange={(e)=>setContact(c=>({...c, email:e.target.value}))} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-red-400 transition shadow hover:shadow-md" required />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-white/90 mb-1">{t("forms.message")} 💬</label>
            <textarea rows={4} value={contact.message} onChange={(e)=>setContact(c=>({...c, message:e.target.value}))} className="w-full rounded-xl px-3 py-2 bg-white/90 text-zinc-900 placeholder-zinc-500 outline-none ring-2 ring-transparent focus:ring-red-400 transition shadow hover:shadow-md" required />
          </div>
          {contactMsg && (
            <div className={`sm:col-span-2 text-sm rounded p-3 ${contactOk ? 'text-green-700 bg-green-50 border border-green-200' : 'text-red-600 bg-red-50 border border-red-200'}`}>{contactMsg}</div>
          )}
          <div className="sm:col-span-2 flex justify-end">
            <button disabled={sending} type="submit" className="inline-flex items-center rounded-xl bg-gradient-to-r from-red-500 via-rose-500 to-amber-500 text-white px-5 py-2.5 hover:brightness-110 hover:shadow-md hover:scale-[1.02] disabled:opacity-60 transition-transform">{t('forms.submit')}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
