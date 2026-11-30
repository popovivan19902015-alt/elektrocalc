import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] px-4 py-6">
      <div className="mx-auto w-full max-w-[440px] text-center">
        <p className="text-sm font-medium text-[var(--foreground)]">
          {siteConfig.name}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
          MVP веб-визитки. Электротехнические калькуляторы появятся позже.
        </p>
        <p className="mt-3 text-xs text-[var(--muted)]">
          © 2026 {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
