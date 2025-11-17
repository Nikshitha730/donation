"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12 rounded-t-2xl border-t border-red-100 bg-gradient-to-r from-rose-50 to-amber-50">
      <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-700">
        <div className="inline-flex items-center gap-2">
          <span>🕊️</span>
          <span>© {new Date().getFullYear()} Blood & Organ Donation</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-red-600">Home</Link>
          <Link href="/donor" className="hover:text-red-600">Donor</Link>
          <Link href="/receiver" className="hover:text-red-600">Receiver</Link>
          <Link href="/admin/login" className="hover:text-red-600">Admin</Link>
          <span className="ml-2 inline-flex items-center gap-3">
            <a href="#" aria-label="Email" className="hover:text-red-600">📧</a>
            <a href="#" aria-label="Twitter" className="hover:text-red-600">🐦</a>
            <a href="#" aria-label="Instagram" className="hover:text-red-600">📸</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
