# Demey Landing — Next.js + Tailwind

Лендинг рекрутингового агентства Demey.

## Стек

- **Next.js 14** (App Router)
- **Tailwind CSS v3**
- **TypeScript**
- Шрифты: Playfair Display + DM Sans (Google Fonts)

## Структура

```
src/
├── app/
│   ├── layout.tsx        — Root layout + metadata (SEO)
│   ├── page.tsx          — Главная страница (сборка секций)
│   └── globals.css       — Tailwind + базовые стили
└── components/
    └── sections/
        ├── Navbar.tsx     — Шапка с мобильным меню
        ├── Hero.tsx       — Главный экран
        ├── Stats.tsx      — Статистика (4 цифры)
        ├── About.tsx      — О компании
        ├── Services.tsx   — 4 направления услуг
        ├── Reviews.tsx    — 4 отзыва клиентов
        ├── ContactForm.tsx — Форма заявки + контакты
        └── Footer.tsx     — Подвал
```

## Установка и запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Что нужно настроить

1. **Форма** (`ContactForm.tsx`): замените заглушку `setTimeout` на реальный API.
   Рекомендуем [Resend](https://resend.com) или [Formspree](https://formspree.io).

2. **Контакты**: обновите email и телефон в `ContactForm.tsx` и `Footer.tsx`.

3. **Метаданные** (`layout.tsx`): обновите title, description, keywords.

4. **Статистика** (`Stats.tsx`): замените цифры на реальные данные компании.

## Деплой

```bash
npm run build
```
