import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { MembershipTierId } from '../data/aexisData';
import { useApp } from '../context/AppContext';

export const MembershipsPage: React.FC = () => {
  const { clubData, dataLoading, user, selectMembership } = useApp();
  const navigate = useNavigate();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [justActivated, setJustActivated] = useState<MembershipTierId | null>(null);

  const handleSelect = (tierId: MembershipTierId) => {
    if (!user) {
      navigate('/profile');
      return;
    }
    selectMembership(tierId, billing);
    setJustActivated(tierId);
    setTimeout(() => setJustActivated(null), 2600);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-12">
      {/* Header + Billing Switch */}
      <div className="border-b pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-2 max-w-2xl">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            03 / Абонементи
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Формати резидентства
          </h1>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] pt-1">
            Прозорі умови без прихованих доплат. Після вибору тарифу ваш цифровий AEXIS Pass у
            кабінеті оновлюється миттєво.
          </p>
        </div>

        {/* Sharp Billing Toggle */}
        <div className="inline-flex border divide-x bg-[var(--bg-panel)] self-start lg:self-end">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`px-5 py-2.5 font-mono-tech text-xs uppercase tracking-wider transition-colors cursor-pointer ${
              billing === 'monthly'
                ? 'bg-[var(--accent)] text-white font-semibold'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            Помісячно
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={`px-5 py-2.5 font-mono-tech text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2 ${
              billing === 'annual'
                ? 'bg-[var(--accent)] text-white font-semibold'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            <span>Річний</span>
            <span className="opacity-80">-18%</span>
          </button>
        </div>
      </div>

      {/* Pricing Matrix */}
      {dataLoading ? (
        <div className="border p-10 text-center font-mono-tech text-xs text-[var(--fg-muted)]">
          Завантаження тарифів...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 border divide-y lg:divide-y-0 lg:divide-x bg-[var(--bg-panel)]">
          {clubData.memberships.map((plan) => {
            const price = billing === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const isCurrent =
              user?.membership.tierId === plan.id && user?.membership.billing === billing;

            return (
              <article
                key={plan.id}
                className={`p-7 sm:p-9 flex flex-col justify-between gap-8 relative ${
                  plan.highlight ? 'bg-[var(--accent-tint)]' : ''
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--accent)]" />
                )}

                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                        {plan.accessHours}
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                        {plan.name}
                      </h2>
                    </div>
                    {plan.highlight && (
                      <span className="px-2.5 py-1 bg-[var(--accent)] text-white font-mono-tech text-[10px] uppercase tracking-widest">
                        Оптимум
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{plan.tagline}</p>

                  {/* Price */}
                  <div className="py-5 border-y flex items-baseline gap-2">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold">
                      {price.toLocaleString('uk-UA')} ₴
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--fg-muted)]">/ місяць</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(plan.id)}
                  disabled={isCurrent}
                  className={`w-full py-3.5 px-5 font-mono-tech text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-default ${
                    plan.highlight
                      ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
                      : 'border border-[var(--border-strong)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white'
                  }`}
                >
                  {justActivated === plan.id ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Активовано у профілі</span>
                    </>
                  ) : isCurrent ? (
                    <span>Ваш поточний тариф</span>
                  ) : (
                    <>
                      <span>{user ? `Перейти на ${plan.name}` : `Обрати ${plan.name}`}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Comparison footnote */}
      <div className="border bg-[var(--bg-panel)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-display text-base font-bold">Пробний гостьовий візит — 600 ₴</div>
          <p className="text-sm text-[var(--fg-muted)]">
            Сума пробного візиту повністю зараховується при оформленні будь-якого абонемента протягом
            7 днів.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="shrink-0 px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-xs uppercase tracking-widest transition-colors cursor-pointer"
        >
          Особистий кабінет
        </button>
      </div>
    </div>
  );
};
