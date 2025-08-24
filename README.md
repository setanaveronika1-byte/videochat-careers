# VideoChat Careers Site (Next.js 14 + Tailwind + Framer Motion)

Готовий сайт‑візитка для рекрутингу у сфері відеочатів.

## 🚀 Функціонал
- Адаптивний лендинг (Hero, Переваги, Вимоги)
- FAQ‑акордеон з анімаціями
- Форма заявки з серверлес‑роутом `/api/apply`
- Надсилання заявок у Telegram (через BOT_TOKEN/CHAT_ID)
- Стильний дизайн (Tailwind), іконки (lucide-react)

## 🔧 Локальний запуск
```bash
npm i
npm run dev
```
Відкрий `http://localhost:3000`.

## 🔐 Заявки у Telegram (необов’язково)
Створи бота у @BotFather, отримай `TELEGRAM_BOT_TOKEN` і `TELEGRAM_CHAT_ID`.
Додай у налаштуваннях середовища змінні:
- `TELEGRAM_BOT_TOKEN=...`
- `TELEGRAM_CHAT_ID=...`

## ☁️ Деплой
### Вариант 1: Vercel
- Імпортуй репозиторій, додай env‑змінні (якщо потрібно)
- Framework Preset: **Next.js**
- Deploy

### Вариант 2: Netlify
- Використай “Deploy to Netlify” (Next.js підтримується з коробки)
- Build command: `npm run build`
- Publish directory: `.next`
- Додай env‑змінні за потреби

### Вариант 3: Render
- Web Service → Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Env‑змінні — аналогічно

> Якщо не хочеш використовувати backend‑роут, можна замінити форму на `mailto:` або сервіс типу Formspree.

## 🧩 Структура
- `app/page.tsx` — головна
- `components/FAQAccordion.tsx`, `CTA.tsx`, `Footer.tsx`
- `app/api/apply/route.ts` — серверлес‑ендпоінт для заявки

## 📝 Ліцензія
Використовуй вільно для свого проєкту.
