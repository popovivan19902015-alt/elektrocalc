import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="px-4 pt-6 pb-2">
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_35%,transparent),transparent_70%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-12 left-0 h-28 w-28 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--warn)_28%,transparent),transparent_70%)]"
          aria-hidden
        />

        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--warn)]" aria-hidden />
          Онлайн-помощник для электриков
        </p>

        <h1 className="text-[1.65rem] font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-[1.8rem]">
          {siteConfig.tagline}
        </h1>

        <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--muted)]">
          {siteConfig.description}
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 text-base font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            Связаться в WhatsApp
          </a>

          <a
            href={`#${siteConfig.featuresSectionId}`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 text-base font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Смотреть возможности
            <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
