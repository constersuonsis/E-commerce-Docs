---
layout: home

hero:
  name: "AutoParts API"
  text: "E-commerce Core REST Documentation"
  tagline: "Бэкенд интернет-магазина автозапчастей: аутентификация, каталог, корзина и заказы."
  actions:
    - theme: brand
      text: Get Started
      link: /auth
    - theme: alt
      text: Explore Catalog API
      link: /catalog

features:
  - title: Production-Ready Endpoints
    details: Четкие контракты запросов/ответов для клиентских приложений, админ-панели и внешних интеграций.
  - title: Consistent Error Model
    details: Унифицированные коды ошибок, валидация и предсказуемые HTTP-статусы во всех разделах API.
  - title: Fast Integration
    details: Примеры cURL и JavaScript для каждого критичного метода, чтобы сократить time-to-first-request.
---

## Быстрый старт

Базовый URL:

`https://api.shop-core.sqzes.szx.su/v1`

::: tip Note
Все даты в API возвращаются в формате ISO 8601 (`UTC`), например: `2026-02-19T14:25:12Z`.
:::

::: warning Warning
Для методов, требующих авторизацию, обязательно передавайте заголовок `Authorization: Bearer <access_token>`.
:::

## Навигация по документации

- [Authentication](/auth)
- [Catalog](/catalog)
- [Cart](/cart)
- [Orders](/orders)

## Проверка доступности API

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/health" \
  -H "Accept: application/json"
```
```js [JavaScript]
const response = await fetch("https://api.shop-core.sqzes.szx.su/v1/health", {
  method: "GET",
  headers: { Accept: "application/json" }
});

const data = await response.json();
console.log(data);
```
:::

```json
{
  "status": "ok",
  "service": "ecommerce-core-api",
  "version": "1.4.0"
}
```
