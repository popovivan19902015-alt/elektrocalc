"use client";

import { Eye, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ActionButtons() {
  function scrollToFeatures() {
    const target = document.getElementById(siteConfig.featuresSectionId);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="px-4 py-4" aria-label="Быстрые действия">
      <div className="grid gap-3">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 text-base font-semibold text-white transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          WhatsApp
        </a>

        <a
          href={siteConfig.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#2AABEE] px-4 text-base font-semibold text-white transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2AABEE]"
        >
          <Send className="h-5 w-5" aria-hidden />
          Telegram
        </a>

        <button
          type="button"
          onClick={scrollToFeatures}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 text-base font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Eye className="h-5 w-5" aria-hidden />
          Смотреть возможности
        </button>
      </div>
    </section>
  );
}
