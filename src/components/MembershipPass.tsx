import React, { useMemo } from 'react';
import { Nfc } from 'lucide-react';
import { MemberProfile, useApp } from '../context/AppContext';

interface MembershipPassProps {
  member: MemberProfile;
}

/** Deterministic 9x9 QR-like matrix derived from member ID */
const QrMatrix: React.FC<{ seed: string }> = ({ seed }) => {
  const cells = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const grid: boolean[] = [];
    for (let idx = 0; idx < 81; idx++) {
      const r = Math.floor(idx / 9);
      const c = idx % 9;
      const inCorner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      if (inCorner) {
        const isBorder =
          r === 0 || r === 2 || r === 6 || r === 8 || c === 0 || c === 2 || c === 6 || c === 8;
        const isCenter = (r === 1 && c === 1) || (r === 1 && c === 7) || (r === 7 && c === 1);
        grid.push(isBorder || isCenter);
      } else {
        hash = Math.imul(hash ^ (idx + 17), 16777619);
        grid.push((hash >>> 0) % 2 === 0);
      }
    }
    return grid;
  }, [seed]);

  return (
    <svg
      viewBox="0 0 9 9"
      role="img"
      aria-label={`QR-код перепустки ${seed}`}
      className="w-16 h-16 bg-white p-1.5 text-[#0a0910]"
    >
      {cells.map((filled, i) =>
        filled ? (
          <rect key={i} x={i % 9} y={Math.floor(i / 9)} width="0.95" height="0.95" fill="currentColor" />
        ) : null
      )}
    </svg>
  );
};

export const MembershipPass: React.FC<MembershipPassProps> = ({ member }) => {
  const { clubData } = useApp();
  const plan = clubData.memberships.find((p) => p.id === member.membership.tierId);
  const isFrozen = member.membership.status === 'frozen';

  return (
    <article className="bg-[#0c0a14] text-[#f3f1fa] border border-[#2f2848] relative">
      {/* Razor top violet accent bar */}
      <div className="h-1 w-full bg-[var(--accent)]" />

      <div className="p-6 sm:p-7 space-y-8">
        {/* Top strip */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-violet-400">
              AEXIS MEMBER PASS • {member.membership.billing === 'annual' ? 'РІЧНИЙ' : 'МІСЯЧНИЙ'}
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              {plan?.name ?? member.membership.tierId.toUpperCase()}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-2.5 py-1 text-[10px] font-mono-tech uppercase tracking-widest border ${
                isFrozen
                  ? 'border-sky-400/40 text-sky-300 bg-sky-400/10'
                  : 'border-emerald-400/40 text-emerald-300 bg-emerald-400/10'
              }`}
            >
              {isFrozen ? 'Заморожено' : 'Активний'}
            </span>
            <Nfc className="w-4 h-4 text-violet-400" aria-hidden="true" />
          </div>
        </div>

        {/* Bottom info + QR */}
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-4 min-w-0">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
                Власник картки
              </div>
              <div className="text-lg font-semibold truncate mt-0.5">{member.name}</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-xs font-mono-tech">
              <div>
                <span className="block text-[10px] text-white/45 uppercase">ID</span>
                <span>{member.id}</span>
              </div>
              <div>
                <span className="block text-[10px] text-white/45 uppercase">Дійсний до</span>
                <span>{member.membership.validUntil}</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[10px] text-white/45 uppercase">Доступ</span>
                <span>{plan?.accessHours ?? '06:00 — 23:30'}</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 border border-white/15 p-1 bg-white">
            <QrMatrix seed={member.id} />
          </div>
        </div>
      </div>
    </article>
  );
};
