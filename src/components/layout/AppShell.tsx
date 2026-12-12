"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLabor } from "@/context/LaborContext";

const NAV_ITEMS = [
  { href: "/", label: "오늘의 노동", emoji: "📝" },
  { href: "/status", label: "캐릭터 상태", emoji: "🎖️" },
  { href: "/shop", label: "보수 상점", emoji: "🏪" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { coins, grade } = useLabor();

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background pb-20 md:pb-8">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-xs border-b-[1.5px] border-ink">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-md bg-primary text-on-primary border-[1.5px] border-ink tactile-shadow flex items-center justify-center text-lg font-bold">
              🌱
            </span>
            <div>
              <span className="font-display font-bold text-lg tracking-tight block leading-none">
                KUSA LABOR
              </span>
              <span className="text-[11px] text-on-surface-variant font-medium">
                오늘의 노동 일지
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border-[1.5px] transition-colors duration-150 ${
                    active
                      ? "bg-primary text-on-primary border-ink tactile-shadow"
                      : "bg-surface-container-low text-on-surface border-transparent hover:border-outline-variant"
                  }`}
                >
                  <span className="mr-1.5">{item.emoji}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Status Badges */}
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1 rounded-full bg-surface-variant border-[1.5px] border-ink text-xs font-bold tabular-nums-code">
              GRADE 0{grade}
            </div>
            <div className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container border-[1.5px] border-ink tactile-shadow text-xs font-bold tabular-nums-code flex items-center gap-1">
              <span>🪙</span>
              <span>{coins} C</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t-[1.5px] border-ink px-2 py-1.5 flex justify-around">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center px-4 py-1 rounded-lg text-xs font-semibold transition-colors ${
                active
                  ? "bg-primary-container/40 text-primary"
                  : "text-on-surface-variant"
              }`}
            >
              <span className="text-base leading-none mb-1">{item.emoji}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
