import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TrainingPlanner } from '../components/TrainingPlanner';
import { GuestPassForm } from '../components/GuestPassForm';

export const HomePage: React.FC = () => {
  const { clubData, dataLoading } = useApp();
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);

  const spaces = clubData.spaces;
  const activeSpace = spaces[activeSpaceIdx];

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* HERO — Swiss Editorial Split */}
      <section className="border-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12">
          {/* Left main display column */}
          <div className="lg:col-span-8 py-12 sm:py-20 lg:pr-12 lg:border-r space-y-8">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              <span className="w-6 h-[2px] bg-[var(--accent)]" />
              <span>Київ • Атлетичний клуб • Ліміт 400 резидентів</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] uppercase">
              Сила без шуму.
              <br />
              Простір для дисципліни.
            </h1>

            <p className="text-base sm:text-lg text-[var(--fg-muted)] max-w-xl leading-relaxed">
              1 800 м² архітектурної тренувальної інфраструктури: олімпійські помости Eleiko,
              25-метрова метаболічна арена, зона контрастного відновлення та цифровий абонемент.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/memberships"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-xs uppercase tracking-widest transition-colors"
              >
                <span>Обрати абонемент</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/schedule"
                className="inline-flex items-center gap-2 px-7 py-3.5 border hover:border-[var(--border-strong)] font-mono-tech text-xs uppercase tracking-widest transition-colors"
              >
                <span>Розклад тижня</span>
              </Link>
            </div>
          </div>

          {/* Right telemetry & architectural blueprint column */}
          <div className="lg:col-span-4 flex flex-col justify-between divide-y border-t lg:border-t-0">
            {/* Custom geometric brand emblem / architectural graphic */}
            <div className="p-7 sm:p-8 blueprint-grid flex-1 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--fg-muted)]">
                <span>STATUS // LIVE</span>
                <span className="text-emerald-500">● ВІДЧИНЕНО</span>
              </div>

              <div className="my-6">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                  Поточна завантаженість
                </div>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-display text-4xl font-bold">32%</span>
                  <span className="font-mono-tech text-xs text-[var(--fg-muted)]">38 / 120 осіб</span>
                </div>
                <div className="h-1.5 w-full bg-[var(--bg-muted)] mt-3">
                  <div className="h-full w-[32%] bg-[var(--accent)]" />
                </div>
              </div>

              <div className="font-mono-tech text-[11px] text-[var(--fg-muted)]">
                Вільні всі 8 олімпійських помостів Z-01
              </div>
            </div>

            {/* Micro-metrics */}
            <div className="grid grid-cols-2 divide-x bg-[var(--bg-panel)]">
              <div className="p-5">
                <div className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                  Cold Plunge
                </div>
                <div className="font-display text-xl font-bold mt-1">6.0°C</div>
              </div>
              <div className="p-5">
                <div className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                  Фінська сауна
                </div>
                <div className="font-display text-xl font-bold mt-1">94°C</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY METRICS STRIP */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 border divide-y lg:divide-y-0 lg:divide-x bg-[var(--bg-panel)]">
          {[
            { num: '1 800 м²', label: 'Площа тренувальних зон' },
            { num: '400', label: 'Максимальний ліміт резидентів' },
            { num: '24/7', label: 'Біометричний доступ Obsidian' },
            { num: '3 зони', label: 'Сила, Кондиція, Відновлення' },
          ].map((item) => (
            <div key={item.label} className="p-6 sm:p-7">
              <div className="font-display text-2xl sm:text-3xl font-bold">{item.num}</div>
              <div className="text-xs text-[var(--fg-muted)] mt-2">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 01 / SPACES INDEX */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-5">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
              01 / Архітектура клубу
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold mt-1">
              Три функціональні зони
            </h2>
          </div>
          <p className="text-sm text-[var(--fg-muted)] max-w-md">
            Чітке зонування простору: кожен зал має окремий мікроклімат, освітлення та
            спеціалізоване обладнання.
          </p>
        </div>

        {dataLoading || !activeSpace ? (
          <div className="border p-10 text-center font-mono-tech text-xs text-[var(--fg-muted)]">
            Завантаження даних клубу з data.json...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 border bg-[var(--bg-panel)]">
            {/* Left selector rows */}
            <div className="lg:col-span-5 divide-y border-b lg:border-b-0 lg:border-r">
              {spaces.map((space, idx) => {
                const isSelected = idx === activeSpaceIdx;
                return (
                  <button
                    key={space.code}
                    type="button"
                    onClick={() => setActiveSpaceIdx(idx)}
                    className={`w-full text-left p-6 transition-colors cursor-pointer relative ${
                      isSelected
                        ? 'bg-[var(--accent-tint)]'
                        : 'hover:bg-[var(--bg-muted)]/60'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent)]" />
                    )}
                    <div className="flex items-center justify-between font-mono-tech text-xs">
                      <span className="text-[var(--accent-text)] font-semibold">{space.code}</span>
                      <span className="text-[var(--fg-muted)]">{space.area}</span>
                    </div>
                    <div className="font-display text-lg font-bold mt-2">{space.name}</div>
                    <div className="font-mono-tech text-[10px] tracking-widest text-[var(--fg-muted)] mt-1">
                      {space.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right detail architectural sheet */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-10 blueprint-grid">
              <div className="flex items-center justify-between font-mono-tech text-xs border-b pb-4 bg-[var(--bg-panel)]/85 px-4 py-2.5 border">
                <span>ЗОНА {activeSpace.code}</span>
                <span>ПЛОЩА: {activeSpace.area}</span>
                <span>ТЕМП: {activeSpace.temp}</span>
              </div>

              <div className="space-y-4 bg-[var(--bg-panel)]/90 border p-6">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">{activeSpace.name}</h3>
                <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
                  {activeSpace.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeSpace.equipment.map((eq) => (
                  <span
                    key={eq}
                    className="px-3 py-1.5 border bg-[var(--bg-panel)] font-mono-tech text-xs"
                  >
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 02 / INTERACTIVE TRAINING PLAN CONSTRUCTOR */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <TrainingPlanner />
      </section>

      {/* 03 / UPCOMING CLASSES TABLE PREVIEW */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-5">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
              03 / Найближчі сесії
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              Групові тренування тижня
            </h2>
          </div>
          <Link
            to="/schedule"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-text)] hover:underline"
          >
            <span>Весь розклад</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="border bg-[var(--bg-panel)] divide-y">
          {clubData.classes.slice(0, 4).map((cls) => (
            <Link
              key={cls.id}
              to="/schedule"
              className="grid grid-cols-12 items-center gap-4 px-6 py-4 hover:bg-[var(--bg-muted)]/60 transition-colors"
            >
              <div className="col-span-3 sm:col-span-2 font-mono-tech text-xs">
                <span className="text-[var(--accent-text)] font-semibold">{cls.day}</span>{' '}
                <span className="text-[var(--fg-muted)]">{cls.time}</span>
              </div>
              <div className="col-span-9 sm:col-span-5 font-medium text-sm sm:text-base">
                {cls.title}
              </div>
              <div className="hidden sm:block sm:col-span-3 text-xs text-[var(--fg-muted)]">
                {cls.trainer} • {cls.zone}
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono-tech text-xs text-[var(--fg-muted)]">
                {cls.spotsTotal - cls.spotsTaken} місць
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04 / GUEST PASS & FEEDBACK FORM WITH REGEX VALIDATION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <GuestPassForm />
      </section>
    </div>
  );
};
