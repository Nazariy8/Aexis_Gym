import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Клуб', num: '01' },
  { to: '/schedule', label: 'Розклад', num: '02' },
  { to: '/memberships', label: 'Абонементи', num: '03' },
  { to: '/profile', label: 'Кабінет', num: '04' },
];

export const Layout: React.FC = () => {
  const { theme, toggleTheme, user, dataError } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      {/* Top architectural bar */}
      <header className="sticky top-0 z-40 border-b bg-[var(--bg)]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="AEXIS — На головну">
            <span className="w-7 h-7 bg-[var(--accent)] text-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5">
                <path d="M4 20L12 4L20 20" strokeLinecap="square" />
                <path d="M8.5 14H15.5" strokeLinecap="square" />
              </svg>
            </span>
            <span className="font-display font-bold tracking-[0.14em] text-base">AEXIS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Основна навігація" className="hidden md:flex items-center h-full">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `h-full px-5 flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider border-b-2 transition-colors ${
                    isActive
                      ? 'border-[var(--accent)] text-[var(--fg)] font-semibold'
                      : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`
                }
              >
                <span className="text-[10px] opacity-55">{item.num}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 pr-3 border-r text-[11px] font-mono-tech text-[var(--fg-muted)]">
              <span className="w-1.5 h-1.5 bg-emerald-500" />
              <span>У ЗАЛІ: 38/120</span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
              className="h-9 px-3 border flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Світла' : 'Темна'}</span>
            </button>

            <Link
              to="/profile"
              className="hidden sm:inline-flex items-center h-9 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-[11px] uppercase tracking-widest transition-colors"
            >
              {user ? user.name.split(' ')[0] : 'Вхід'}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Відкрити меню"
              aria-expanded={mobileOpen}
              className="md:hidden w-9 h-9 border flex items-center justify-center cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Мобільна навігація"
            className="md:hidden border-t bg-[var(--bg-panel)] divide-y"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-6 py-4 text-xs font-mono-tech uppercase tracking-wider ${
                    isActive
                      ? 'bg-[var(--accent-tint)] text-[var(--accent-text)] font-semibold'
                      : 'text-[var(--fg-muted)]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="opacity-60">{item.num}</span>
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      {/* Global fetch error banner (if data.json fails) */}
      {dataError && (
        <div role="alert" className="border-b bg-rose-600/10 text-rose-500 px-5 py-3 text-xs font-mono-tech text-center">
          Помилка завантаження даних: {dataError}
        </div>
      )}

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Architectural Footer */}
      <footer className="border-t mt-24 bg-[var(--bg-panel)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x">
          <div className="md:col-span-5 py-10 md:pr-8 space-y-3">
            <div className="font-display font-bold tracking-[0.14em] text-base">AEXIS</div>
            <p className="text-sm text-[var(--fg-muted)] max-w-sm leading-relaxed">
              Атлетичний клуб закритого формату в Києві. Олімпійське обладнання, метаболічний
              тренінг та зона контрастного відновлення.
            </p>
          </div>

          <div className="md:col-span-4 py-10 md:px-8 space-y-2 text-sm">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
              Локація та години
            </div>
            <p>Київ, вул. Велика Васильківська, 72А</p>
            <p className="text-[var(--fg-muted)] font-mono-tech text-xs">
              06:00 — 23:30 • OBSIDIAN 24/7
            </p>
          </div>

          <div className="md:col-span-3 py-10 md:pl-8 space-y-2 text-sm">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
              Зв’язок
            </div>
            <p className="font-mono-tech text-xs">+380 (44) 390-88-20</p>
            <p className="text-[var(--fg-muted)] text-xs font-mono-tech">concierge@aexis.club</p>
          </div>
        </div>

        <div className="border-t">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] font-mono-tech text-[var(--fg-muted)]">
            <span>© {new Date().getFullYear()} AEXIS ATHLETIC CLUB</span>
            <span>KYIV / 50.4317° N, 30.5168° E</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
