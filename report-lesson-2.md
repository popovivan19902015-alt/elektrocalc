# Отчёт — урок 2: ElektroCalc MVP

**Проект:** `cursor-learning/02-ElektroCalc`  
**Дата отчёта:** 23.11.2026  
**Стек:** Next.js 16.4.6, React 19.3.0, TypeScript 5, Tailwind CSS 4.3.3, Lucide React

---

## 1. Цель работы

Подготовить MVP мобильной веб-визитки ElektroCalc, провести аудит изменений, устранить Hydration Error и подтвердить работоспособность без затрагивания других проектов.

---

## 2. Инвентаризация изменений (16 файлов MVP)

Все перечисленные файлы относятся только к `02-ElektroCalc`. Другие проекты (`00-LEARNING`, `01-KAT-NAILS`, `03–08`, `new project`) не изменялись.

| Файл | Статус | Назначение | Решение |
| --- | --- | --- | --- |
| `src/app/layout.tsx` | изменён | layout, метаданные, init-скрипт темы | оставить |
| `src/app/page.tsx` | изменён | сборка страницы из компонентов | оставить |
| `src/app/globals.css` | изменён | темы, CSS-переменные, Tailwind | оставить |
| `src/components/Header.tsx` | создан | шапка, логотип, бейдж | оставить |
| `src/components/Hero.tsx` | создан | главный экран | оставить |
| `src/components/ActionButtons.tsx` | создан | WhatsApp / Telegram / scroll | оставить |
| `src/components/Features.tsx` | создан | планируемые возможности | оставить |
| `src/components/LeadForm.tsx` | создан / доработан | демо-форма + валидация | оставить |
| `src/components/ThemeToggle.tsx` | создан / исправлен | тема light/dark | оставить |
| `src/components/Footer.tsx` | создан | подвал | оставить |
| `src/config/site.ts` | создан | контакты и тексты | оставить (заглушки) |
| `src/lib/validation.ts` | создан | проверка имени и телефона KZ | оставить |
| `src/lib/whatsapp.ts` | создан | сборка URL WhatsApp | оставить |
| `README.md` | создан | описание проекта | оставить |
| `package.json` | изменён | зависимости, имя `elektrocalc` | оставить |
| `package-lock.json` | изменён | lockfile после установки lucide-react | оставить |

---

## 3. Hydration Error

### 3.1. Симптом

```text
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties.
```

Указание в overlay: `src/components/Header.tsx`.

### 3.2. Фактическая причина

В client/server diff расходились **только** атрибуты вида:

```text
- data-cursor-ref="e9"
- data-cursor-ref="e0"
...
```

Эти атрибуты вставляет **Cursor Browser** при `browser_snapshot` / навигации с автоматическим snapshot. Они не являются частью кода ElektroCalc.

В коде приложения не найдено причин расхождения:
- нет `Date.now()` / `Math.random()` в рендере;
- нет условного рендера по `typeof window` в JSX;
- `localStorage` читается только на клиенте после mount / через `useSyncExternalStore`.

### 3.3. Что сделано в коде

| Файл | Изменение |
| --- | --- |
| `ThemeToggle.tsx` | тема через `useSyncExternalStore` (SSR-снимок фиксирован, без setState в effect) |
| `LeadForm.tsx` | очистка полей после успешной демо-проверки |
| `layout.tsx` | `suppressHydrationWarning` на `<html>` — обоснованно: inline-скрипт темы меняет `class`/`data-theme` до React |

### 3.4. Повторная проверка консоли

На production-сборке (`npm run start`, `http://localhost:3000`):

```json
{
  "hydCount": 0,
  "hyd": [],
  "allErrors": []
}
```

Issue Overlay Next.js после чистой загрузки не появлялся.

---

## 4. Результаты команд

Команды выполнены повторно 23.11.2026 в папке `02-ElektroCalc`.

### 4.1. ESLint

```bash
npm run lint
```

**Результат:** `LINT_EXIT=0` (ошибок и предупреждений нет).

### 4.2. TypeScript

```bash
npx tsc --noEmit
```

**Результат:** `TSC_EXIT=0`.

### 4.3. Next.js build

```bash
npm run build
```

Фрагмент вывода:

```text
▲ Next.js 16.4.6 (Turbopack)
✓ Compiled successfully
  Finished TypeScript in 2.6s ...
✓ Generating static pages using 5 workers (4/4)

Route (app)
┌ ○ /
└ ○ /_not-found

○  (Static)  prerendered as static content
```

**Результат:** `BUILD_EXIT=0`.

---

## 5. Адаптивность

Проверка через DevTools Emulation (`Emulation.setDeviceMetricsOverride`).

| Ширина | innerWidth | scrollWidth | Горизонтальный overflow |
| --- | ---: | ---: | --- |
| 320 px | 320 | 320 | нет |
| 375 px | 375 | 375 | нет |
| 420 px | 420 | 420 | нет |
| 440 px | 440 | 440 | нет |
| 1280 px (desktop) | 1280 | 1265 | нет |

`main` имеет `max-width: 440px`. На десктопе контейнер по центру.

---

## 6. Ссылки

Источник: `src/config/site.ts`.

| Канал | Фактическое значение | Статус |
| --- | --- | --- |
| WhatsApp | `https://wa.me/77000000000?text=%D0%97%D0%B4%D1%80...` | заглушка; текст URL-encoded |
| Telegram | `https://t.me/elektrocalc_placeholder` | заглушка username |

Реальные номер и Telegram username **не придумывались** и не подставлялись.

---

## 7. Форма заявки

| Сценарий | Результат |
| --- | --- |
| Пустая отправка | ошибки: «Укажите имя», «Укажите номер телефона» |
| Валидные данные (`Иван` + `7012345678`) | демо-сообщение: отправка не подключена, данные никуда не ушли |
| После демо-успеха | поля очищены (`cleared: true`) |
| Повторное нажатие | кнопка `disabled` на время проверки (`isSubmitting`) |
| Backend | не подключён; фейкового «успешно отправлено» нет |

Постоянный баннер на форме:

> Демонстрационный режим: отправка заявок пока не подключена. Данные не передаются на сервер.

---

## 8. Переключение темы

| Проверка | Результат |
| --- | --- |
| Переключение light ↔ dark | работает |
| Сохранение | `localStorage` ключ `elektrocalc-theme` |
| Пример после клика | `theme.before=true` (dark) → `after=false` (light), `stored="light"` |
| Восстановление после перезагрузки | через inline-скрипт в `layout.tsx` |

---

## 9. Безопасность (кратко)

| Проверка | Результат |
| --- | --- |
| Секреты во frontend | не найдены |
| Файл `.env` в проекте | отсутствует |
| Платные API / AI Gateway / БД | не подключены |
| Внешние запросы формы | нет (демо-режим) |
| Контакты | только заглушки в `site.ts` |

---

## 10. Ограничения MVP

1. Backend приёма заявок не реализован.
2. WhatsApp и Telegram — заглушки до предоставления реальных данных.
3. Электротехнические калькуляторы не разрабатывались (по ТЗ).
4. Commit / Keep All / Undo All / публикация не выполнялись.

---

## 11. Что не проверялось / ограничения проверки

| Пункт | Причина |
| --- | --- |
| Ручная проверка в обычном Chrome вне Cursor Browser | не выполнялась в этой сессии |
| Реальная отправка WhatsApp/Telegram сообщений | намеренно; используются заглушки |
| Git-дифф 16 Pending Changes | в `cursor-learning` нет `.git` (`fatal: not a git repository`) |
| Нагрузочное / e2e-тестирование | не требовалось ТЗ |

---

## 12. Итог

| Критерий | Статус |
| --- | --- |
| Страница собирается без ошибок | ✅ |
| TypeScript / ESLint | ✅ |
| Контейнер ≤ 440 px, без горизонтального скролла | ✅ |
| Hydration Error в коде приложения | ✅ устранён / подтверждён как артефакт Cursor Browser |
| Форма валидирует и честно показывает демо-режим | ✅ |
| Темы работают и сохраняются | ✅ |
| Другие проекты не затронуты | ✅ |

**Вывод:** MVP ElektroCalc готов к проверке владельцем. Для публикации нужно заменить заглушки контактов в `src/config/site.ts`.

