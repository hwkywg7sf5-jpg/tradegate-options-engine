"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon, type IconName } from "@/components/icons";

const navigation: { label: string; href: string; icon: IconName }[] = [
  { label: "Dashboard", href: "/", icon: "dashboard" },
  { label: "Market Health", href: "/market-health", icon: "health" },
  { label: "Phase 1 Watchlist", href: "/phase-1-watchlist", icon: "watchlist" },
  { label: "Phase 2 Checker", href: "/phase-2-contract-checker", icon: "checker" },
  { label: "Trade Journal", href: "/trade-journal", icon: "journal" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-sm font-bold tracking-tight text-emerald-300">TG</span>
      <span>
        <span className="block text-base font-bold tracking-wide text-white">TradeGate</span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400/70">Options Engine</span>
      </span>
    </Link>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {navigation.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              active ? "bg-emerald-400/12 text-emerald-300" : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
            }`}
          >
            <Icon name={item.icon} className="size-4.5 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/8 bg-[#081411]/92 p-4 backdrop-blur md:flex md:flex-col">
        <Brand />
        <div className="mt-10 flex-1"><NavLinks /></div>
        <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-3">
          <p className="text-xs font-semibold text-emerald-300">Foundation mode</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">Shell only. Market data and engine rules are not connected yet.</p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/8 bg-[#07110f]/90 px-4 backdrop-blur md:ml-64 md:px-8">
        <div className="md:hidden"><Brand /></div>
        <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 md:block">Options Engine Workspace</p>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/3 px-3 py-1.5 text-xs font-medium text-slate-400 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            App shell ready
          </span>
          <button className="grid size-10 place-items-center rounded-lg border border-white/8 text-slate-300 md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Icon name="menu" className="size-5" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button className="absolute inset-0 bg-black/60" onClick={() => setMenuOpen(false)} aria-label="Close menu overlay" />
          <aside className="relative flex h-full w-[min(82vw,19rem)] flex-col border-r border-white/10 bg-[#081411] p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <Brand />
              <button className="grid size-9 place-items-center text-slate-400" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <Icon name="close" className="size-5" />
              </button>
            </div>
            <div className="mt-10"><NavLinks onNavigate={() => setMenuOpen(false)} /></div>
          </aside>
        </div>
      )}

      <main className="p-4 md:ml-64 md:p-8 lg:p-10">{children}</main>
    </div>
  );
}
