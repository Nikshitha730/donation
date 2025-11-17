"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingNav() {
  const pathname = usePathname();
  const isActive = (p: string) => pathname === p;
  return (
    <nav className="md:hidden fixed bottom-3 left-0 right-0 z-40 px-4">
      <div className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white/90 backdrop-blur shadow-lg">
        <ul className="grid grid-cols-4 text-sm">
          <li>
            <Link
              href="/"
              aria-label="Home"
              className={`flex flex-col items-center gap-0.5 py-2 ${isActive("/")?"text-red-600":"text-zinc-700 hover:text-red-600"}`}
            >
              <span>🏠</span>
              <span className="text-[11px]">Home</span>
            </Link>
          </li>
          <li>
            <Link
              href="/donor"
              aria-label="Donor"
              className={`flex flex-col items-center gap-0.5 py-2 ${isActive("/donor")?"text-red-600":"text-zinc-700 hover:text-red-600"}`}
            >
              <span>💉</span>
              <span className="text-[11px]">Donor</span>
            </Link>
          </li>
          <li>
            <Link
              href="/receiver"
              aria-label="Receiver"
              className={`flex flex-col items-center gap-0.5 py-2 ${isActive("/receiver")?"text-red-600":"text-zinc-700 hover:text-red-600"}`}
            >
              <span>💗</span>
              <span className="text-[11px]">Receiver</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/login"
              aria-label="Admin"
              className={`flex flex-col items-center gap-0.5 py-2 ${isActive("/admin")||isActive("/admin/login")?"text-red-600":"text-zinc-700 hover:text-red-600"}`}
            >
              <span>⚙️</span>
              <span className="text-[11px]">Admin</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
