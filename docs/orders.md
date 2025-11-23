# Orders API

Раздел описывает оформление заказа, историю, повтор заказа и получение документов.

- Base path: `/orders`
- Requires auth: yes

::: tip Note
При создании заказа сервер фиксирует цены и скидки на момент оформления.
:::

## POST /orders

Создание нового заказа из текущей корзины.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| delivery_method | string | yes | `pickup` или `courier` |
| delivery_address_id | string | no | Обязателен для `courier` |
| payment_method | string | yes | `card`, `sbp`, `cash` |
| comment | string | no | Комментарий к заказу |
| contact_phone | string | yes | Контактный телефон |

### Example Response `201`

```json
{
  "order_id": "ord_7001",
  "order_number": "AP-2026-000701",
  "status": "created",
  "payment_status": "pending",
  "total": 9810,
  "currency": "RUB",
  "created_at": "2026-02-19T11:00:00Z"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 201 | Заказ создан |
| 400 | Ошибка в данных заказа |
| 409 | Корзина пуста или невалидна |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/orders" \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "delivery_method": "courier",
    "delivery_address_id": "addr_100",
    "payment_method": "card",
    "comment": "Позвонить за 30 минут",
    "contact_phone": "+79990000000"
  }'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders", {
  method: "POST",
  headers: {
    Authorization: "Bearer <access_token>",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    delivery_method: "courier",
    delivery_address_id: "addr_100",
    payment_method: "card",
    comment: "Позвонить за 30 минут",
    contact_phone: "+79990000000"
  })
});
```
:::

## GET /orders

История заказов пользователя.

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| page | number | no | Номер страницы |
| limit | number | no | Размер страницы |
| status | string | no | Фильтр по статусу |
| date_from | string | no | Начальная дата (`YYYY-MM-DD`) |
| date_to | string | no | Конечная дата (`YYYY-MM-DD`) |

### Example Response `200`

```json
{
  "items": [
    {
      "order_id": "ord_7001",
      "order_number": "AP-2026-000701",
      "status": "processing",
      "payment_status": "paid",
      "total": 9810,
      "currency": "RUB",
      "created_at": "2026-02-19T11:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 14
  }
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | История получена |
| 401 | Неавторизован |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/orders?page=1&limit=20&status=processing" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders?page=1&limit=20&status=processing", {
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## GET /orders/{orderId}

Детализация конкретного заказа.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| orderId | string | yes | Идентификатор заказа |

### Example Response `200`

```json
{
  "order_id": "ord_7001",
  "order_number": "AP-2026-000701",
  "status": "processing",
  "payment_status": "paid",
  "delivery_method": "courier",
  "delivery_address": {
    "city": "Moscow",
    "street": "Lenina",
    "house": "10"
  },
  "items": [
    {
      "product_id": "prd_1001",
      "name": "Масляный фильтр Bosch",
      "quantity": 2,
      "unit_price": 1190,
      "line_total": 2380
    }
  ],
  "totals": {
    "subtotal": 10560,
    "discount_total": 1200,
    "delivery_fee": 450,
    "grand_total": 9810,
    "currency": "RUB"
  }
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Заказ найден |
| 404 | Заказ не найден |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001", {
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## POST /orders/{orderId}/cancel

Отмена заказа пользователем.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| orderId | string | yes | Идентификатор заказа |

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| reason | string | yes | Причина отмены |

### Example Response `200`

```json
{
  "order_id": "ord_7001",
  "status": "cancelled",
  "cancelled_at": "2026-02-19T11:25:43Z",
  "refund_status": "scheduled"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Заказ отменен |
| 409 | Заказ уже в стадии, где отмена невозможна |

::: warning Warning
Заказы в статусах `shipped` и `delivered` не могут быть отменены через API.
:::

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001/cancel" \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"reason":"Изменились планы"}'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001/cancel", {
  method: "POST",
  headers: {
    Authorization: "Bearer <access_token>",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ reason: "Изменились планы" })
});
```
:::

## POST /orders/{orderId}/repeat

Повторяет заказ и создает новую корзину с теми же позициями.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| orderId | string | yes | Идентификатор исходного заказа |

### Example Response `200`

```json
{
  "source_order_id": "ord_6500",
  "new_cart_items": 5,
  "out_of_stock_items": [
    "prd_1110"
  ],
  "message": "Order repeated into cart"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Заказ повторен |
| 404 | Заказ не найден |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/orders/ord_6500/repeat" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders/ord_6500/repeat", {
  method: "POST",
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## GET /orders/{orderId}/invoice

Получение ссылки на PDF-счет (или бинарного PDF, в зависимости от режима).

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| orderId | string | yes | Идентификатор заказа |

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| mode | string | no | `link` (default) или `binary` |

### Example Response `200` (`mode=link`)

```json
{
  "order_id": "ord_7001",
  "invoice_url": "https://cdn.shop-core.sqzes.szx.su/invoices/ord_7001.pdf",
  "expires_at": "2026-02-20T11:00:00Z"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Счет доступен |
| 404 | Документ не найден |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001/invoice?mode=link" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001/invoice?mode=link", {
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## GET /orders/{orderId}/tracking

Трекинг статуса доставки заказа.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| orderId | string | yes | Идентификатор заказа |

### Example Response `200`

```json
{
  "order_id": "ord_7001",
  "carrier": "CDEK",
  "tracking_number": "CDK12457890",
  "status": "in_transit",
  "history": [
    {
      "status": "accepted",
      "timestamp": "2026-02-19T13:00:00Z",
      "location": "Moscow"
    },
    {
      "status": "in_transit",
      "timestamp": "2026-02-20T09:20:00Z",
      "location": "Tver"
    }
  ]
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Трекинг получен |
| 404 | Данные доставки не найдены |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001/tracking" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/orders/ord_7001/tracking", {
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::
