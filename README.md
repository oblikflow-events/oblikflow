# ОБЛИК — Astro Project

Перенос сайта `ver40_oblikflow_seo_upgraded_.html` на фреймворк **Astro 4**.

## Структура проекта

```
oblikflow-astro/
├── astro.config.mjs
├── package.json
├── README.md
└── src/
    ├── components/
    │   ├── Preloader.astro         # Анимированный прелоадер с SVG-логотипом
    │   ├── Header.astro            # Шапка с навигацией, лого и переключателем языка
    │   ├── Hero.astro              # Hero-секция + Trust Bar (видео фон)
    │   ├── Capabilities.astro      # Сетка «Возможности» (6 карточек)
    │   ├── AllInclusive.astro      # «Всё включено» — 9 фич
    │   ├── Tariffs.astro           # 3 тарифа + модал с калькулятором + форма заявки
    │   ├── Cases.astro             # Кейсы (горизонтальный слайдер с видео)
    │   ├── Process.astro           # 4 шага процесса
    │   ├── Guarantees.astro        # 3 гарантии
    │   ├── CTA.astro               # Финальный призыв к действию (видео фон)
    │   ├── PersonalCalc.astro      # Поп-ап персонального расчёта + дейтпикер
    │   └── FooterAndModals.astro   # Футер + Privacy Modal + Success/Error модалы
    ├── data/
    │   └── tariffs.js              # Данные тарифов (ESM-экспорт, для SSG)
    ├── layouts/
    │   └── Layout.astro            # Базовый HTML-лейаут (мета, SEO, JSON-LD, шрифты)
    ├── pages/
    │   ├── index.astro             # Главная страница — русский язык (/)
    │   └── en/
    │       └── index.astro         # Английская версия (/en/)
    ├── scripts/
    │   ├── main.js                 # Вся JS-логика: модалы, тарифы, формы, Telegram
    │   └── datepicker.js           # Кастомный date picker (двуязычный)
    └── styles/
        └── global.css              # Все стили (~1 200 строк)
```

## Быстрый старт

```bash
# Установить зависимости
npm install

# Запустить dev-сервер
npm run dev
# → http://localhost:4321/        (RU)
# → http://localhost:4321/en/     (EN)

# Production-сборка
npm run build

# Предпросмотр production-сборки
npm run preview
```

## Языковые маршруты

| URL        | Язык    |
|------------|---------|
| `/`        | Русский |
| `/en/`     | English |

Переключатель языка в шапке перенаправляет через `window.location.href`.

## Telegram-уведомления

В файле `src/scripts/main.js` укажите ваши реальные данные:

```js
const TG_BOT_TOKEN = 'ВАШ_ТОКЕН_БОТА';
const TG_CHAT_ID   = 'ВАШ_CHAT_ID';
```

Текущие значения скопированы из оригинального HTML-файла.

## Медиафайлы (видео, изображения, иконки)

Все `src` ссылаются на пути вида `/forclients/oblikflow/assets/...`.  
Разместите папку `forclients/` в директории `public/` вашего Astro-проекта:

```
public/
└── forclients/
    └── oblikflow/
        └── assets/
            ├── videos/
            ├── images/
            └── icons/
```

## Деплой

Astro по умолчанию генерирует статические файлы в папку `dist/`.  
Разместите содержимое `dist/` на любом хостинге (Nginx, Apache, Vercel, Netlify, etc.).

### Пример Nginx-конфига (сохранение старых URL)

```nginx
server {
    root /var/www/oblikflow/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /en {
        try_files $uri $uri/ /en/index.html;
    }
}
```

## Что сохранено из оригинала

- ✅ Все тексты на двух языках (RU / EN)
- ✅ Полные данные тарифов и цены для калькулятора
- ✅ Вся логика калькулятора (гости, часы, опции)
- ✅ Кастомный date picker
- ✅ Отправка заявок в Telegram
- ✅ Все SEO-мета теги, JSON-LD, hreflang
- ✅ Прелоадер с SVG анимацией
- ✅ Мобильная навигация (бургер)
- ✅ Все модальные окна (тариф, заявка, персональный расчёт, политика, успех/ошибка)
- ✅ Lazy loading видео (Cases-слайдер)
- ✅ Desktop/Mobile видео фоны (Hero, CTA)
- ✅ Глобальный tooltip
- ✅ Полный CSS (~1 200 строк) без изменений
