import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  EMAIL_REGEX,
  NAME_REGEX,
  UA_PHONE_REGEX,
  formatUaPhone,
} from '../utils/validation';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const GuestPassForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!NAME_REGEX.test(name.trim())) {
      next.name = 'Введіть коректне ім’я (2–50 літер без цифр).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Некоректний формат email (наприклад, name@domain.ua).';
    }
    if (!UA_PHONE_REGEX.test(phone.trim())) {
      next.phone = 'Формат телефону: +380 (XX) XXX-XX-XX.';
    }
    if (message.trim().length > 0 && message.trim().length < 10) {
      next.message = 'Коментар має містити щонайменше 10 символів або залиште поле порожнім.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitted(true);
  };

  const reset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="border bg-[var(--bg-panel)] grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r flex flex-col justify-between gap-8">
        <div className="space-y-4">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            04 / Зворотний зв’язок
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
            Запис на гостьовий візит
          </h2>
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
            Залиште заявку на пробне тренування або екскурсію клубом. Менеджер підтвердить зручний
            час протягом 30 хвилин.
          </p>
        </div>

        <dl className="space-y-2 text-xs font-mono-tech text-[var(--fg-muted)] pt-4 border-t">
          <div className="flex justify-between">
            <dt>АДРЕСА</dt>
            <dd className="text-[var(--fg)]">В. Васильківська, 72А</dd>
          </div>
          <div className="flex justify-between">
            <dt>ГОСТЬОВИЙ ДЕНЬ</dt>
            <dd className="text-[var(--fg)]">600 ₴ (входить у тариф)</dd>
          </div>
          <div className="flex justify-between">
            <dt>ГРАФІК</dt>
            <dd className="text-[var(--fg)]">06:00 — 23:30</dd>
          </div>
        </dl>
      </div>

      <div className="lg:col-span-7 p-7 sm:p-10">
        {submitted ? (
          <div className="h-full flex flex-col justify-center items-start space-y-4">
            <div className="w-10 h-10 bg-[var(--accent)] text-white flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold">Заявку прийнято</h3>
            <p className="text-sm text-[var(--fg-muted)] max-w-md">
              Дякуємо, <strong className="text-[var(--fg)]">{name}</strong>. Підтвердження
              гостьового візиту надіслано на <span className="font-mono-tech">{email}</span>.
            </p>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-2.5 border border-[var(--border-strong)] font-mono-tech text-xs uppercase tracking-wider hover:bg-[var(--bg-muted)] transition-colors cursor-pointer"
            >
              Надіслати ще одну заявку
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="guest-name"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
                >
                  Ім’я *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Назар Коваленко"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="text-xs text-rose-500 mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="guest-phone"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
                >
                  Телефон *
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatUaPhone(e.target.value))}
                  placeholder="+380 (67) 000-00-00"
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full px-3.5 py-2.5 border bg-[var(--bg)] font-mono-tech text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.phone && (
                  <p role="alert" className="text-xs text-rose-500 mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="guest-email"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
              >
                Email *
              </label>
              <input
                id="guest-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@aexis.club"
                aria-invalid={Boolean(errors.email)}
                className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="text-xs text-rose-500 mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="guest-msg"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fg-muted)] mb-1.5"
              >
                Коментар (необов’язково)
              </label>
              <textarea
                id="guest-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Бажаний день, цікавить силова зона або Recovery Vault..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-3.5 py-2.5 border bg-[var(--bg)] text-sm focus:border-[var(--accent)] focus:outline-none resize-none"
              />
              {errors.message && (
                <p role="alert" className="text-xs text-rose-500 mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono-tech text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Надіслати заявку
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
