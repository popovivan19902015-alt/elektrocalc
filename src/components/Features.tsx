import {
  Cable,
  Calculator,
  Gauge,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";

type FeatureItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const features: FeatureItem[] = [
  {
    title: "Электрические расчёты",
    description:
      "Быстрые формулы и подсказки для повседневных электротехнических задач.",
    icon: Calculator,
  },
  {
    title: "Расчёт мощности и тока",
    description:
      "Планируем удобный калькулятор мощности, тока и базовых параметров сети.",
    icon: Gauge,
  },
  {
    title: "Подбор кабеля",
    description:
      "Помощь в выборе сечения и типа кабеля под нагрузку и условия монтажа.",
    icon: Cable,
  },
  {
    title: "Инструменты для электрика",
    description:
      "Набор полезных утилит и справочников прямо в одном мобильном сервисе.",
    icon: Wrench,
  },
];

export function Features() {
  return (
    <section
      id={siteConfig.featuresSectionId}
      className="scroll-mt-24 px-4 py-4"
      aria-labelledby="features-heading"
    >
      <div className="mb-4">
        <h2
          id="features-heading"
          className="text-xl font-bold tracking-tight text-[var(--foreground)]"
        >
          Планируемые возможности
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
          Эти инструменты ещё в разработке. Сейчас страница знакомит с будущим
          функционалом ElektroCalc.
        </p>
      </div>

      <ul className="grid gap-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <li
              key={feature.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[var(--foreground)]">
                      {feature.title}
                    </h3>
                    <span className="rounded-md bg-[var(--warn-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--warn)]">
                      Скоро
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {feature.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
