"use client";
import React from 'react';
import { setupI18n } from '@/i18n';

// Initialize i18n at module load so it's ready before first render
try {
  const saved = typeof window !== 'undefined' ? (localStorage.getItem('lang') || 'en') : 'en';
  setupI18n(saved as any);
} catch {
  setupI18n('en');
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
