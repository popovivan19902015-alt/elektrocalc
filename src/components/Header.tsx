import { Zap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[440px] items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-white shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
            aria-hidden
          >
            <Zap className="h-5 w-5 fill-current" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold tracking-tight text-[var(--foreground)]">
              {siteConfig.name}
            </p>
            <span className="mt-0.5 inline-flex items-center rounded-md bg-[var(--warn-soft)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-[var(--warn)]">
              {siteConfig.statusBadge}
            </span>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
