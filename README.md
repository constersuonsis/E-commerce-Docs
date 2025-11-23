# AutoParts API Docs

Документация REST API для e-commerce платформы автозапчастей, переписанной с PHP на Go.

Проект собран на VitePress и предназначен для портфолио, внутреннего онбординга и быстрого старта интеграций.

## Stack

- VitePress
- Markdown (API reference)

## Local Run

```bash
npm install
npm run docs:dev
```

## Build

```bash
npm run docs:build
npm run docs:preview
```

## Structure

- `docs/index.md` - главная страница документации.
- `docs/auth.md` - аутентификация и управление сессией.
- `docs/catalog.md` - каталог, поиск и фильтрация.
- `docs/cart.md` - корзина и купоны.
- `docs/orders.md` - оформление и управление заказами.
- `docs/.vitepress/config.mjs` - конфигурация сайта, навигация и сайдбар.

## Domain

Планируемый домен документации: `https://docs-shop.sqzes.szx.su`.
