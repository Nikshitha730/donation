"use client";
import Link from "next/link";
import React from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function Header() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();
  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const linkCls = (href: string) => {
    const active = pathname === href;
    return `relative transition-colors ${active ? 'text-red-700' : 'text-zinc-700 hover:text-red-700'}`;
  };

  return (
    <header className="sticky top-0 z-30 border-b border-red-100/60 bg-gradient-to-r from-white/80 via-rose-50/80 to-amber-50/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="font-semibold text-red-700 hover:text-red-800 inline-flex items-center gap-2">
            <span>❤️🩸</span>
            <span>Blood & Organ Donation</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className={linkCls('/')}>{t('nav.home')}</Link>
            <Link href="/donor" className={linkCls('/donor')}>{t('nav.donor')}</Link>
            <Link href="/receiver" className={linkCls('/receiver')}>{t('nav.receiver')}</Link>
            <Link href="/admin/login" className={linkCls('/admin')}>{t('nav.admin')}</Link>
            <LanguageSwitcher />
          </nav>
          <button
            aria-label="Toggle menu"
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 text-zinc-700 hover:bg-zinc-50"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4 fade-in">
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/" onClick={() => setOpen(false)} className={`rounded-md px-3 py-2 hover:bg-zinc-50 ${pathname==='/'?'text-red-700':''}`}>{t('nav.home')}</Link>
              <Link href="/donor" onClick={() => setOpen(false)} className={`rounded-md px-3 py-2 hover:bg-zinc-50 ${pathname==='/donor'?'text-red-700':''}`}>{t('nav.donor')}</Link>
              <Link href="/receiver" onClick={() => setOpen(false)} className={`rounded-md px-3 py-2 hover:bg-zinc-50 ${pathname==='/receiver'?'text-red-700':''}`}>{t('nav.receiver')}</Link>
              <Link href="/admin/login" onClick={() => setOpen(false)} className={`rounded-md px-3 py-2 hover:bg-zinc-50 ${pathname==='/admin/login'?'text-red-700':''}`}>{t('nav.admin')}</Link>
              <div className="px-3 py-2"><LanguageSwitcher /></div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
