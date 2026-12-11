import { useState } from 'react';
import { ArrowUpRight, List, X } from '@phosphor-icons/react';

interface NavbarProps {
  downloadUrl: string;
}

const NAV_LINKS = [
  { label: 'Cobain Live', href: '#playground' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Benchmark', href: '#benchmark' },
  { label: 'Harga', href: '#harga' },
] as const;

export function Navbar({ downloadUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Menu utama"
        className="pointer-events-auto mx-auto flex max-w-4xl items-center justify-between rounded-full border border-[#263142] bg-[#151C26]/90 px-4 py-2.5 backdrop-blur-md shadow-[0_14px_38px_rgba(4,8,16,0.45)]"
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-full px-1 py-0.5 text-[#EEF2F6]">
          <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#0E131A" />
            <rect x="4" y="4" width="56" height="56" rx="11" stroke="#263142" strokeWidth="3" />
            <path d="M18 22H46M32 22V45" stroke="#2DD49F" strokeWidth="7" strokeLinecap="square" />
            <circle cx="46" cy="42" r="5" fill="#F26464" />
          </svg>
          <span className="font-display text-base font-bold tracking-tight">TakSit</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#9CA9BA] transition-colors hover:text-[#EEF2F6]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={downloadUrl}
            referrerPolicy="no-referrer"
            className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2DD49F] py-1.5 pl-4 pr-1.5 text-sm font-bold text-[#062017] transition-colors hover:bg-[#45E3B1]"
          >
            <span>Download Gratis</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#062017] text-[#2DD49F] transition-transform group-hover:scale-105">
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#263142] bg-[#0E131A] text-[#EEF2F6] md:hidden"
          >
            {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-4xl rounded-2xl border border-[#263142] bg-[#151C26]/95 p-4 backdrop-blur-md shadow-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#EEF2F6] hover:bg-[#1C2532]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={downloadUrl}
              referrerPolicy="no-referrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#2DD49F] px-4 py-2.5 text-sm font-bold text-[#062017]"
            >
              <span>Download Untuk Windows</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
