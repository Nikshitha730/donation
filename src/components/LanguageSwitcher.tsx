"use client";
import React from 'react';
import { useTranslation } from 'react-i18next';
import type { SupportedLang } from '@/i18n';

const options: { code: SupportedLang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'kn', label: 'ಕಂ' },
  { code: 'ml', label: 'മ' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  // After mount, switch to user's saved language (if any) to avoid SSR/CSR mismatch
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem('lng');
    if (saved && saved !== i18n.language) {
      i18n.changeLanguage(saved);
    }
  }, [i18n]);

  const onChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lng = e.target.value as SupportedLang;
    i18n.changeLanguage(lng);
    if (typeof window !== 'undefined') localStorage.setItem('lng', lng);
  };

  return (
    <select
      onChange={onChange}
      value={i18n.language as SupportedLang}
      className="border border-zinc-300 rounded-md px-2 py-1 text-sm bg-white"
      aria-label="Language selector"
    >
      {options.map((o) => (
        <option key={o.code} value={o.code}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
