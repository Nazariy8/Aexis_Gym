import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SavedTrainingPlan } from '../data/aexisData';
import { useApp } from '../context/AppContext';

type Level = SavedTrainingPlan['level'];
type Focus = SavedTrainingPlan['focus'];

const LEVELS: { id: Level; label: string; factor: number }[] = [
  { id: 'beginner', label: 'Початківець', factor: 0.85 },
  { id: 'intermediate', label: 'Середній', factor: 1.0 },
  { id: 'advanced', label: 'Просунутий', factor: 1.18 },
];

const FOCUSES: { id: Focus; label: string; met: number; templates: { title: string; zone: string }[] }[] = [
  {
    id: 'strength',
    label: 'Сила та гіпертрофія',
    met: 6.2,
    templates: [
      { title: 'Базовий жим + верх тіла', zone: 'Z-01' },
      { title: 'Присідання + задній ланцюг', zone: 'Z-01' },
      { title: 'Тяга + стабілізація кору', zone: 'Z-01' },
      { title: 'Мобільність + сауна/холод', zone: 'Z-03' },
      { title: 'Акцентна гіпертрофія', zone: 'Z-01' },
      { title: 'Метаболічний фінішер', zone: 'Z-02' },
    ],
  },
  {
    id: 'conditioning',
    label: 'Витривалість (HYROX)',
    met: 8.4,
    templates: [
      { title: 'Інтервали SkiErg + біг', zone: 'Z-02' },
      { title: 'Силова база на все тіло', zone: 'Z-01' },
      { title: 'Сани + функціональний меткон', zone: 'Z-02' },
      { title: 'Аеробна база 45 хв', zone: 'Z-02' },
      { title: 'Контрастне відновлення', zone: 'Z-03' },
      { title: 'Темповий атлетичний блок', zone: 'Z-02' },
    ],
  },
  {
    id: 'hybrid',
    label: 'Гібридний атлетизм',
    met: 7.3,
    templates: [
      { title: 'Важка атлетика: техніка', zone: 'Z-01' },
      { title: 'Velocity HIIT + сани', zone: 'Z-02' },
      { title: 'Бокс: кондиція', zone: 'Combat' },
      { title: 'Декомпресія + Cold Plunge', zone: 'Z-03' },
      { title: 'Силовий верх/низ', zone: 'Z-01' },
      { title: 'Суботній крос-блок', zone: 'Z-02' },
    ],
  },
  {
    id: 'recovery',
    label: 'Тонус та відновлення',
    met: 4.5,
    templates: [
      { title: 'Мобільність та хребет', zone: 'Z-03' },
      { title: 'Помірна силова база', zone: 'Z-01' },
      { title: 'Дихальний протокол + холод', zone: 'Z-03' },
      { title: 'Низькоударне кардіо', zone: 'Z-02' },
      { title: 'Функціональний кор', zone: 'Z-01' },
      { title: 'Сауна 94°C + розтяжка', zone: 'Z-03' },
    ],
  },
];

const WEEK_PATTERNS: Record<number, string[]> = {
  1: ['Ср'],
  2: ['Вт', 'Пт'],
  3: ['Пн', 'Ср', 'Пт'],
  4: ['Пн', 'Вт', 'Чт', 'Сб'],
  5: ['Пн', 'Вт', 'Ср', 'Пт', 'Сб'],
  6: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};

export const TrainingPlanner: React.FC = () => {
  const { user, saveTrainingPlan } = useApp();
  const navigate = useNavigate();

  const [level, setLevel] = useState<Level>('intermediate');
  const [focus, setFocus] = useState<Focus>('hybrid');
  const [daysInput, setDaysInput] = useState('4');
  const [minutesInput, setMinutesInput] = useState('60');
  const [weightInput, setWeightInput] = useState('76');
  const [savedNotice, setSavedNotice] = useState(false);

  // Edge-case validation for numeric fields
  const validation = useMemo(() => {
    const days = Number(daysInput);
    const mins = Number(minutesInput);
    const weight = Number(weightInput);
    const errors: { days?: string; minutes?: string; weight?: string } = {};

    if (!Number.isInteger(days) || days < 1 || days > 6) {
      errors.days = 'Вкажіть ціле число від 1 до 6 днів';
    }
    if (!Number.isFinite(mins) || mins < 30 || mins > 120) {
      errors.minutes = 'Тривалість сесії: від 30 до 120 хв';
    }
    if (!Number.isFinite(weight) || weight < 35 || weight > 200) {
      errors.weight = 'Маса тіла: від 35 до 200 кг';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      days: Math.min(6, Math.max(1, Math.round(days || 3))),
      mins: Math.min(120, Math.max(30, Math.round(mins || 60))),
      weight: Math.min(200, Math.max(35, weight || 75)),
    };
  }, [daysInput, minutesInput, weightInput]);

  const generatedPlan = useMemo<SavedTrainingPlan>(() => {
    const focusObj = FOCUSES.find((f) => f.id === focus) ?? FOCUSES[0];
    const levelObj = LEVELS.find((l) => l.id === level) ?? LEVELS[1];
    const daysList = WEEK_PATTERNS[validation.days] ?? WEEK_PATTERNS[3];

    const sessions = daysList.map((day, idx) => {
      const tpl = focusObj.templates[idx % focusObj.templates.length];
      return {
        day,
        title: tpl.title,
        zone: tpl.zone,
        duration: validation.mins,
      };
    });

    const totalMinutes = validation.days * validation.mins;
    // MET formula: kcal = MET * weight(kg) * duration(hours) * levelFactor
    const estimatedKcal = Math.round(
      focusObj.met * validation.weight * (totalMinutes / 60) * levelObj.factor
    );

    return {
      level,
      focus,
      daysPerWeek: validation.days,
      minutesPerSession: validation.mins,
      totalMinutes,
      estimatedKcal,
      sessions,
    };
  }, [focus, level, validation]);

  const handleSave = () => {
    if (!validation.isValid) return;
    if (!user) {
      navigate('/profile');
      return;
    }
    saveTrainingPlan(generatedPlan);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="border bg-[var(--bg-panel)]">
      {/* Header strip */}
      <div className="border-b px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            Інтерактивний конструктор
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold mt-1">
            Тижневий план тренувань
          </h2>
        </div>
        <span className="font-mono-tech text-xs text-[var(--fg-muted)]">
          Розрахунок обсягу та MET-витрат
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-5 p-6 space-y-6 border-b lg:border-b-0 lg:border-r">
          {/* Level */}
          <div className="space-y-2">
            <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
              01. Рівень підготовки
            </label>
            <div className="grid grid-cols-3 border divide-x">
              {LEVELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLevel(item.id)}
                  className={`py-2.5 px-2 text-xs font-medium transition-colors cursor-pointer ${
                    level === item.id
                      ? 'bg-[var(--accent)] text-white'
                      : 'hover:bg-[var(--bg-muted)] text-[var(--fg-muted)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Focus */}
          <div className="space-y-2">
            <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
              02. Напрямок циклу
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {FOCUSES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFocus(item.id)}
                  className={`text-left px-3.5 py-2.5 border text-xs font-medium transition-colors cursor-pointer ${
                    focus === item.id
                      ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--fg)]'
                      : 'hover:border-[var(--border-strong)] text-[var(--fg-muted)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Numeric inputs with edge-case validation */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="planner-days"
                className="block font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
              >
                Днів (1–6)
              </label>
              <input
                id="planner-days"
                type="number"
                min={1}
                max={6}
                value={daysInput}
                onChange={(e) => setDaysInput(e.target.value)}
                aria-invalid={Boolean(validation.errors.days)}
                className="w-full px-3 py-2 border bg-[var(--bg)] font-mono-tech text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              {validation.errors.days && (
                <p role="alert" className="text-[11px] text-rose-500 mt-1 leading-tight">
                  {validation.errors.days}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="planner-mins"
                className="block font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
              >
                Хв (30–120)
              </label>
              <input
                id="planner-mins"
                type="number"
                min={30}
                max={120}
                step={5}
                value={minutesInput}
                onChange={(e) => setMinutesInput(e.target.value)}
                aria-invalid={Boolean(validation.errors.minutes)}
                className="w-full px-3 py-2 border bg-[var(--bg)] font-mono-tech text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              {validation.errors.minutes && (
                <p role="alert" className="text-[11px] text-rose-500 mt-1 leading-tight">
                  {validation.errors.minutes}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="planner-weight"
                className="block font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
              >
                Вага (кг)
              </label>
              <input
                id="planner-weight"
                type="number"
                min={35}
                max={200}
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                aria-invalid={Boolean(validation.errors.weight)}
                className="w-full px-3 py-2 border bg-[var(--bg)] font-mono-tech text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              {validation.errors.weight && (
                <p role="alert" className="text-[11px] text-rose-500 mt-1 leading-tight">
                  {validation.errors.weight}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={!validation.isValid}
            className="w-full py-3 px-5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-xs uppercase tracking-widest transition-colors disabled:opacity-40 cursor-pointer flex items-center justify-center gap-2"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" />
                <span>План збережено в кабінет</span>
              </>
            ) : (
              <span>{user ? 'Зберегти план у профіль' : 'Увійти, щоб зберегти план'}</span>
            )}
          </button>
        </div>

        {/* Output Schedule Matrix */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          {/* Summary KPI strip */}
          <div className="grid grid-cols-3 border-b divide-x">
            <div className="p-5">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                Сесій / тиждень
              </div>
              <div className="font-display text-2xl font-bold mt-1">
                {generatedPlan.daysPerWeek}
              </div>
            </div>
            <div className="p-5">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                Загальний час
              </div>
              <div className="font-display text-2xl font-bold mt-1">
                {(generatedPlan.totalMinutes / 60).toFixed(1)} год
              </div>
            </div>
            <div className="p-5">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                Оцінка витрат
              </div>
              <div className="font-display text-2xl font-bold mt-1 text-[var(--accent-text)]">
                ~{generatedPlan.estimatedKcal} ккал
              </div>
            </div>
          </div>

          {/* Generated Sessions List */}
          <div className="divide-y flex-1">
            {generatedPlan.sessions.map((session, i) => (
              <div
                key={`${session.day}-${i}`}
                className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm hover:bg-[var(--bg-muted)]/50 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono-tech text-xs font-semibold w-8 text-[var(--accent-text)]">
                    {session.day}
                  </span>
                  <span className="font-medium truncate">{session.title}</span>
                </div>
                <div className="flex items-center gap-4 shrink-0 font-mono-tech text-xs text-[var(--fg-muted)]">
                  <span>{session.zone}</span>
                  <span>{session.duration} хв</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
