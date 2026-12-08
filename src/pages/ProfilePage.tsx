import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Edit3,
  LogOut,
  Snowflake,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MembershipPass } from '../components/MembershipPass';
import {
  EMAIL_REGEX,
  NAME_REGEX,
  UA_PHONE_REGEX,
  formatUaPhone,
} from '../utils/validation';

export const ProfilePage: React.FC = () => {
  const {
    clubData,
    user,
    loginDemo,
    login,
    register,
    logout,
    updateProfile,
    toggleFreezeMembership,
    toggleBookClass,
  } = useApp();

  // Auth form state
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Profile edit state
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editGoal, setEditGoal] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!EMAIL_REGEX.test(email.trim())) {
      setAuthError('Введіть коректний email (наприклад, member@aexis.club).');
      return;
    }
    if (password.length < 6) {
      setAuthError('Пароль має містити щонайменше 6 символів.');
      return;
    }

    if (authMode === 'login') {
      login(email);
    } else {
      if (!NAME_REGEX.test(name.trim())) {
        setAuthError('Введіть коректне ім’я (2–50 літер без цифр).');
        return;
      }
      if (phone.trim() && !UA_PHONE_REGEX.test(phone.trim())) {
        setAuthError('Некоректний телефон. Формат: +380 (XX) XXX-XX-XX.');
        return;
      }
      register({
        name,
        email,
        phone: phone.trim() || '+380 (67) 000-00-00',
        goal,
      });
    }
  };

  const startEditing = () => {
    if (!user) return;
    setEditName(user.name);
    setEditPhone(user.phone);
    setEditGoal(user.goal);
    setEditError(null);
    setEditing(true);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!NAME_REGEX.test(editName.trim())) {
      setEditError('Некоректне ім’я (2–50 літер).');
      return;
    }
    if (!UA_PHONE_REGEX.test(editPhone.trim())) {
      setEditError('Формат телефону: +380 (XX) XXX-XX-XX.');
      return;
    }
    updateProfile({
      name: editName.trim(),
      phone: editPhone.trim(),
      goal: editGoal.trim() || user?.goal,
    });
    setEditing(false);
  };

  // UNAUTHENTICATED VIEW
  if (!user) {
    return (
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 border bg-[var(--bg-panel)]">
          {/* Left info column */}
          <div className="lg:col-span-5 p-8 sm:p-10 bg-[#0c0a14] text-[#f3f1fa] border-b lg:border-b-0 lg:border-r border-[#241f36] flex flex-col justify-between gap-10">
            <div className="space-y-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-violet-400">
                04 / Кабінет резидента
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                Цифровий ключ AEXIS
              </h1>
              <p className="text-sm text-white/70 leading-relaxed">
                Увійдіть, щоб відкрити свій QR-абонемент, керувати статусом підписки, зберігати
                тренувальний план і бронювати групові сесії.
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/15">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-violet-300">
                Демо-доступ в один клік
              </div>
              <button
                type="button"
                onClick={loginDemo}
                className="w-full py-3 px-4 bg-white text-[#0c0a14] hover:bg-violet-100 font-mono-tech text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Увійти як Олексій (APEX)</span>
              </button>
            </div>
          </div>

          {/* Right auth form */}
          <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
            <div className="inline-flex border divide-x">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError(null);
                }}
                className={`px-5 py-2 font-mono-tech text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-[var(--accent)] text-white font-semibold'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                Вхід
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError(null);
                }}
                className={`px-5 py-2 font-mono-tech text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-[var(--accent)] text-white font-semibold'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                Реєстрація
              </button>
            </div>

            {authError && (
              <div role="alert" className="p-3 border border-rose-500/40 bg-rose-500/10 text-rose-500 text-xs">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} noValidate className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block font-mono-tech text-[11px] uppercase text-[var(--fg-muted)] mb-1.5"
                  >
                    Ім’я та прізвище *
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Назар Коваленко"
                    className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block font-mono-tech text-[11px] uppercase text-[var(--fg-muted)] mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@aexis.club"
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block font-mono-tech text-[11px] uppercase text-[var(--fg-muted)] mb-1.5"
                >
                  Пароль (мін. 6 символів) *
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {authMode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="auth-phone"
                      className="block font-mono-tech text-[11px] uppercase text-[var(--fg-muted)] mb-1.5"
                    >
                      Телефон
                    </label>
                    <input
                      id="auth-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(formatUaPhone(e.target.value))}
                      placeholder="+380 (67) 000-00-00"
                      className="w-full px-3.5 py-2.5 border bg-[var(--bg)] font-mono-tech text-sm focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="auth-goal"
                      className="block font-mono-tech text-[11px] uppercase text-[var(--fg-muted)] mb-1.5"
                    >
                      Тренувальна ціль
                    </label>
                    <input
                      id="auth-goal"
                      type="text"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="Сила, витривалість..."
                      className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                {authMode === 'login' ? 'Увійти в кабінет' : 'Створити профіль'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED DASHBOARD
  const bookedClasses = clubData.classes.filter((c) => user.bookedClassIds.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-10">
      {/* Header */}
      <div className="border-b pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            Резидент клубу • з {user.memberSince}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
            {user.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 px-4 py-2 border hover:border-rose-500/50 hover:text-rose-500 font-mono-tech text-xs uppercase tracking-wider transition-colors self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Вийти</span>
        </button>
      </div>

      {/* Top Row: Digital Pass + Stats/Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <MembershipPass member={user} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/memberships"
              className="py-3 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <span>Змінити тариф</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={toggleFreezeMembership}
              className="py-3 px-4 border hover:border-[var(--border-strong)] font-mono-tech text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Snowflake className="w-4 h-4 text-sky-500" />
              <span>
                {user.membership.status === 'active'
                  ? 'Заморозити абонемент'
                  : 'Розморозити абонемент'}
              </span>
            </button>
          </div>
        </div>

        {/* Right: KPI Strip + Personal Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 border divide-x divide-y sm:divide-y-0 bg-[var(--bg-panel)]">
            {[
              { label: 'Візити / міс', value: user.membership.visitsThisMonth },
              { label: 'Серія тижнів', value: user.membership.streakWeeks },
              { label: 'PT сесії', value: user.membership.ptSessionsLeft },
              { label: 'Гостьові', value: user.membership.guestPassesLeft },
            ].map((stat) => (
              <div key={stat.label} className="p-4">
                <div className="font-display text-2xl font-bold">{stat.value}</div>
                <div className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="border bg-[var(--bg-panel)] p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="font-display text-base font-bold">Особисті дані</h2>
              {!editing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase text-[var(--accent-text)] hover:underline cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Змінити</span>
                </button>
              )}
            </div>

            {editing ? (
              <form onSubmit={saveEdit} className="space-y-3">
                {editError && (
                  <p role="alert" className="text-xs text-rose-500">
                    {editError}
                  </p>
                )}
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Ім’я"
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  value={editPhone}
                  onChange={(e) => setEditPhone(formatUaPhone(e.target.value))}
                  placeholder="+380 (67) 000-00-00"
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] font-mono-tech text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  value={editGoal}
                  onChange={(e) => setEditGoal(e.target.value)}
                  placeholder="Тренувальна ціль"
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--accent)] text-white font-mono-tech text-xs uppercase cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Зберегти</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 border font-mono-tech text-xs uppercase cursor-pointer"
                  >
                    Скасувати
                  </button>
                </div>
              </form>
            ) : (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                    Email
                  </dt>
                  <dd className="mt-1 font-medium">{user.email}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                    Телефон
                  </dt>
                  <dd className="mt-1 font-mono-tech text-xs">{user.phone}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                    Тренувальний фокус
                  </dt>
                  <dd className="mt-1 font-medium">{user.goal}</dd>
                </div>
              </dl>
            )}
          </div>
        </div>
      </div>

      {/* Saved Weekly Training Plan (if generated from HomePage constructor) */}
      {user.trainingPlan && (
        <div className="border bg-[var(--bg-panel)]">
          <div className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold">Збережений тижневий план</h2>
            <span className="font-mono-tech text-xs text-[var(--accent-text)]">
              {user.trainingPlan.daysPerWeek} дн/тиж • {(user.trainingPlan.totalMinutes / 60).toFixed(1)} год • ~
              {user.trainingPlan.estimatedKcal} ккал
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x">
            {user.trainingPlan.sessions.map((s, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between gap-3 text-sm">
                <div>
                  <span className="font-mono-tech text-xs text-[var(--accent-text)] mr-2">{s.day}</span>
                  <span className="font-medium">{s.title}</span>
                </div>
                <span className="font-mono-tech text-xs text-[var(--fg-muted)] shrink-0">
                  {s.zone}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Row: Booked Classes + Check-in Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border bg-[var(--bg-panel)]">
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <h2 className="font-display text-base font-bold">
              Активні записи ({bookedClasses.length})
            </h2>
            <Link
              to="/schedule"
              className="font-mono-tech text-xs uppercase text-[var(--accent-text)] hover:underline"
            >
              + Розклад
            </Link>
          </div>

          {bookedClasses.length === 0 ? (
            <div className="p-8 text-sm text-[var(--fg-muted)] text-center">
              Немає активних записів. Оберіть сесію у розкладі клубу.
            </div>
          ) : (
            <div className="divide-y">
              {bookedClasses.map((cls) => (
                <div key={cls.id} className="px-6 py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono-tech text-xs text-[var(--accent-text)]">
                      {cls.day} • {cls.time} • {cls.zone}
                    </div>
                    <div className="font-medium text-sm mt-0.5">{cls.title}</div>
                    <div className="text-xs text-[var(--fg-muted)]">{cls.trainer}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookClass(cls.id)}
                    aria-label={`Скасувати запис на ${cls.title}`}
                    className="p-2 border border-transparent hover:border-rose-500/40 text-[var(--fg-muted)] hover:text-rose-500 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 border bg-[var(--bg-panel)]">
          <div className="px-6 py-4 border-b">
            <h2 className="font-display text-base font-bold">Журнал візитів</h2>
          </div>
          <div className="divide-y">
            {user.recentVisits.map((v, i) => (
              <div key={i} className="px-6 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-medium">{v.zone}</div>
                  <div className="font-mono-tech text-[11px] text-[var(--fg-muted)]">{v.date}</div>
                </div>
                <span className="font-mono-tech text-xs px-2.5 py-1 border bg-[var(--bg)]">
                  {v.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
