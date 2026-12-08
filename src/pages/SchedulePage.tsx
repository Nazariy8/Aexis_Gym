import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { GymClass } from '../data/aexisData';
import { useApp } from '../context/AppContext';

const DAYS: ('Всі' | GymClass['day'])[] = ['Всі', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const CATEGORIES: ('Усі' | GymClass['category'])[] = [
  'Усі',
  'Сила',
  'Кондиція',
  'Відновлення',
  'Єдиноборства',
];

export const SchedulePage: React.FC = () => {
  const { clubData, dataLoading, user, toggleBookClass } = useApp();
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState<'Всі' | GymClass['day']>('Всі');
  const [selectedCategory, setSelectedCategory] = useState<'Усі' | GymClass['category']>('Усі');

  const filtered = clubData.classes.filter((c) => {
    const dayOk = selectedDay === 'Всі' || c.day === selectedDay;
    const catOk = selectedCategory === 'Усі' || c.category === selectedCategory;
    return dayOk && catOk;
  });

  const handleBook = (classId: string) => {
    if (!user) {
      navigate('/profile');
      return;
    }
    toggleBookClass(classId);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-16">
      {/* Page Header */}
      <div className="border-b pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            02 / Програми та розклад
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
            Тижневий розклад
          </h1>
        </div>
        <p className="text-sm text-[var(--fg-muted)] max-w-md">
          Фільтруйте сесії за днем та напрямком. Кожен запис одразу відображається у вашому
          особистому кабінеті резидента.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap border divide-x bg-[var(--bg-panel)]">
          {DAYS.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2.5 text-xs font-mono-tech transition-colors cursor-pointer ${
                selectedDay === day
                  ? 'bg-[var(--accent)] text-white font-semibold'
                  : 'text-[var(--fg-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 border text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent-text)] font-semibold'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Schedule Table */}
      <div className="border bg-[var(--bg-panel)] divide-y">
        {/* Table head (desktop) */}
        <div className="hidden md:grid grid-cols-12 px-6 py-3 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--fg-muted)] bg-[var(--bg-muted)]/40">
          <div className="col-span-2">Час / День</div>
          <div className="col-span-4">Тренування</div>
          <div className="col-span-2">Тренер</div>
          <div className="col-span-2">Зона / Місця</div>
          <div className="col-span-2 text-right">Дія</div>
        </div>

        {dataLoading ? (
          <div className="p-10 text-center font-mono-tech text-xs text-[var(--fg-muted)]">
            Завантаження розкладу...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[var(--fg-muted)]">
            За обраними фільтрами занять не знайдено.
          </div>
        ) : (
          filtered.map((cls) => {
            const isBooked = user?.bookedClassIds.includes(cls.id) ?? false;
            const spotsLeft = Math.max(0, cls.spotsTotal - cls.spotsTaken - (isBooked ? 1 : 0));

            return (
              <div
                key={cls.id}
                className="grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-4 px-6 py-5 hover:bg-[var(--bg-muted)]/35 transition-colors"
              >
                <div className="md:col-span-2 flex md:block items-center gap-3 font-mono-tech">
                  <div className="text-xs text-[var(--accent-text)] font-semibold">{cls.day}</div>
                  <div className="text-lg font-semibold">{cls.time}</div>
                  <div className="text-[11px] text-[var(--fg-muted)]">{cls.duration} хв</div>
                </div>

                <div className="md:col-span-4 space-y-1">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                    {cls.category} • Інтенсивність {'■'.repeat(cls.intensity)}
                    {'□'.repeat(3 - cls.intensity)}
                  </div>
                  <h2 className="font-display text-base sm:text-lg font-bold">{cls.title}</h2>
                </div>

                <div className="md:col-span-2 text-sm text-[var(--fg-muted)]">{cls.trainer}</div>

                <div className="md:col-span-2 font-mono-tech text-xs space-y-0.5">
                  <div>{cls.zone}</div>
                  <div className="text-[var(--fg-muted)]">
                    Вільно: {spotsLeft} / {cls.spotsTotal}
                  </div>
                </div>

                <div className="md:col-span-2 md:text-right w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => handleBook(cls.id)}
                    className={`w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer ${
                      isBooked
                        ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-500 hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-500'
                        : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
                    }`}
                  >
                    {isBooked ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Записано</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>{user ? 'Записатись' : 'Увійти'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Trainers Roster */}
      <section className="space-y-6 pt-4">
        <div className="border-b pb-4 flex items-end justify-between">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
              Команда
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              Тренерський склад
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[var(--fg-muted)]">
            0{clubData.trainers.length} фахівці
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x bg-[var(--bg-panel)]">
          {clubData.trainers.map((t) => (
            <article key={t.code} className="p-6 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--fg-muted)]">
                <span className="text-[var(--accent-text)] font-semibold">{t.code}</span>
                <span>Досвід: {t.experience}</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold">{t.name}</h3>
                <div className="font-mono-tech text-[11px] uppercase text-[var(--accent-text)]">
                  {t.role}
                </div>
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed pt-1">{t.specialty}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
