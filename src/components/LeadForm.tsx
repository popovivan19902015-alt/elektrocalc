"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import {
  hasLeadFormErrors,
  normalizeKzLocalPhone,
  validateLeadForm,
  type LeadFormErrors,
} from "@/lib/validation";

type FormStatus = "idle" | "demo";

export function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handlePhoneChange(value: string) {
    setPhone(normalizeKzLocalPhone(value));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateLeadForm({ name, phone });
    setErrors(nextErrors);

    if (hasLeadFormErrors(nextErrors)) {
      setStatus("idle");
      return;
    }

    setIsSubmitting(true);

    // Демонстрационный режим: backend не подключён, данные никуда не отправляются.
    window.setTimeout(() => {
      setName("");
      setPhone("");
      setErrors({});
      setIsSubmitting(false);
      setStatus("demo");
    }, 400);
  }

  return (
    <section
      id={siteConfig.leadFormSectionId}
      className="scroll-mt-24 px-4 py-4"
      aria-labelledby="lead-form-heading"
    >
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2
          id="lead-form-heading"
          className="text-xl font-bold tracking-tight text-[var(--foreground)]"
        >
          Оставить заявку
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
          Заполните форму — мы свяжемся с вами, когда приём заявок будет
          подключён.
        </p>

        <div
          className="mt-4 rounded-2xl border border-[var(--warn-border)] bg-[var(--warn-soft)] px-3 py-2 text-sm text-[var(--warn)]"
          role="status"
        >
          Демонстрационный режим: отправка заявок пока не подключена. Данные не
          передаются на сервер.
        </div>

        <form className="mt-4 space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              htmlFor="lead-name"
              className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
            >
              Имя
            </label>
            <input
              id="lead-name"
              name="name"
              type="text"
              autoComplete="name"
              inputMode="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "lead-name-error" : undefined}
              className="min-h-12 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 text-base text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
              placeholder="Как к вам обращаться"
            />
            {errors.name ? (
              <p
                id="lead-name-error"
                className="mt-1.5 text-sm text-[var(--danger)]"
                role="alert"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="lead-phone"
              className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
            >
              Телефон
            </label>
            <div className="flex gap-2">
              <span className="inline-flex min-h-12 min-w-[4.5rem] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 text-base font-semibold text-[var(--foreground)]">
                {siteConfig.phoneCountryCode}
              </span>
              <input
                id="lead-phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="numeric"
                value={phone}
                onChange={(event) => handlePhoneChange(event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "lead-phone-error" : "lead-phone-hint"
                }
                className="min-h-12 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 text-base text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                placeholder="7012345678"
              />
            </div>
            <p
              id="lead-phone-hint"
              className="mt-1.5 text-xs text-[var(--muted)]"
            >
              Код Казахстана {siteConfig.phoneCountryCode}. Введите 10 цифр
              номера.
            </p>
            {errors.phone ? (
              <p
                id="lead-phone-error"
                className="mt-1.5 text-sm text-[var(--danger)]"
                role="alert"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[var(--warn)] px-4 text-base font-semibold text-[#1a1205] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--warn)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Проверка..." : "Оставить заявку"}
          </button>
        </form>

        {status === "demo" ? (
          <p
            className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-3 text-sm leading-relaxed text-[var(--muted)]"
            role="status"
          >
            Форма заполнена корректно, но отправка заявок пока не подключена.
            Данные никуда не отправлены. Свяжитесь через WhatsApp или Telegram.
          </p>
        ) : null}
      </div>
    </section>
  );
}
