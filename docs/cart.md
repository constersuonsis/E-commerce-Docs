# Cart API

Методы для управления корзиной пользователя и синхронизации гостевой корзины.

- Base path: `/cart`
- Requires auth: yes (кроме сценариев guest sync по токену устройства)

::: warning Warning
При обновлении количества API может ограничить значение текущим остатком на складе.
:::

## POST /cart/items

Добавление товара в корзину.

### Headers

| Header | Required | Description |
|---|---|---|
| Authorization | yes | `Bearer <access_token>` |

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| product_id | string | yes | Идентификатор товара |
| quantity | number | yes | Количество |

### Example Response `201`

```json
{
  "item_id": "cart_item_201",
  "product_id": "prd_1001",
  "quantity": 2,
  "unit_price": 1190,
  "line_total": 2380,
  "currency": "RUB"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 201 | Товар добавлен |
| 400 | Некорректное количество |
| 404 | Товар не найден |
| 409 | Недостаточный остаток |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/cart/items" \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": "prd_1001",
    "quantity": 2
  }'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart/items", {
  method: "POST",
  headers: {
    Authorization: "Bearer <access_token>",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    product_id: "prd_1001",
    quantity: 2
  })
});
```
:::

## DELETE /cart/items/{itemId}

Удаление позиции из корзины.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| itemId | string | yes | Идентификатор позиции корзины |

### Example Response `200`

```json
{
  "message": "Item removed",
  "item_id": "cart_item_201"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Позиция удалена |
| 404 | Позиция не найдена |

::: code-group
```bash [cURL]
curl -X DELETE "https://api.shop-core.sqzes.szx.su/v1/cart/items/cart_item_201" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart/items/cart_item_201", {
  method: "DELETE",
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## PATCH /cart/items/{itemId}

Обновление количества позиции корзины.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| itemId | string | yes | Идентификатор позиции |

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| quantity | number | yes | Новое количество (>=1) |

### Example Response `200`

```json
{
  "item_id": "cart_item_201",
  "quantity": 3,
  "unit_price": 1190,
  "line_total": 3570,
  "currency": "RUB"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Количество обновлено |
| 400 | Некорректное количество |
| 409 | Товара недостаточно |

::: code-group
```bash [cURL]
curl -X PATCH "https://api.shop-core.sqzes.szx.su/v1/cart/items/cart_item_201" \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"quantity": 3}'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart/items/cart_item_201", {
  method: "PATCH",
  headers: {
    Authorization: "Bearer <access_token>",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ quantity: 3 })
});
```
:::

## DELETE /cart

Полная очистка корзины.

### Example Response `200`

```json
{
  "message": "Cart cleared",
  "cleared_items": 4
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Корзина очищена |
| 401 | Неавторизован |

::: code-group
```bash [cURL]
curl -X DELETE "https://api.shop-core.sqzes.szx.su/v1/cart" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart", {
  method: "DELETE",
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## POST /cart/sync

Синхронизация гостевой корзины с пользовательской после логина.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| guest_cart_token | string | yes | Токен гостевой корзины |
| strategy | string | no | `merge` (default) или `replace` |

### Example Response `200`

```json
{
  "message": "Cart synchronized",
  "strategy": "merge",
  "added_items": 3,
  "merged_items": 2
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Корзины синхронизированы |
| 404 | Гостевая корзина не найдена |

::: tip Note
`merge` объединяет корзины, `replace` полностью заменяет пользовательскую корзину гостевой.
:::

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/cart/sync" \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "guest_cart_token": "gst_abcd1234",
    "strategy": "merge"
  }'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart/sync", {
  method: "POST",
  headers: {
    Authorization: "Bearer <access_token>",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    guest_cart_token: "gst_abcd1234",
    strategy: "merge"
  })
});
```
:::

## GET /cart/total

Возвращает итоговые суммы корзины.

### Example Response `200`

```json
{
  "items_count": 4,
  "subtotal": 10560,
  "discount_total": 1200,
  "delivery_fee": 450,
  "grand_total": 9810,
  "currency": "RUB"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Итоги получены |
| 401 | Неавторизован |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/cart/total" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart/total", {
  method: "GET",
  headers: { Authorization: "Bearer <access_token>" }
});
```
:::

## POST /cart/coupons/apply

Применение промокода к корзине.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| code | string | yes | Промокод |

### Example Response `200`

```json
{
  "code": "WINTER10",
  "status": "applied",
  "discount_type": "percent",
  "discount_value": 10,
  "discount_total": 1056
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Промокод применен |
| 404 | Промокод не найден |
| 409 | Промокод невалиден для текущей корзины |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/cart/coupons/apply" \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"code":"WINTER10"}'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/cart/coupons/apply", {
  method: "POST",
  headers: {
    Authorization: "Bearer <access_token>",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ code: "WINTER10" })
});
```
:::
