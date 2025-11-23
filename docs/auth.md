# Authentication API

Раздел описывает работу с учетными записями, токенами и пользовательской сессией.

- Base path: `/auth`
- Auth scheme: `Bearer JWT`

::: tip Note
`access_token` живет 15 минут, `refresh_token` живет 30 дней.
:::

## POST /auth/register

Регистрация нового пользователя.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| email | string | yes | Email пользователя, уникальный в системе |
| password | string | yes | Пароль (минимум 8 символов) |
| first_name | string | yes | Имя |
| last_name | string | yes | Фамилия |
| phone | string | no | Телефон в международном формате |

### Example Response `201`

```json
{
  "user_id": "usr_9f3a2d",
  "email": "alex@example.com",
  "status": "active",
  "created_at": "2026-02-19T10:00:00Z"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 201 | Пользователь создан |
| 400 | Некорректные данные |
| 409 | Email уже зарегистрирован |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alex@example.com",
    "password": "S3cureP@ss!",
    "first_name": "Alex",
    "last_name": "Ivanov",
    "phone": "+79990000000"
  }'
```
```js [JavaScript]
const response = await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "alex@example.com",
    password: "S3cureP@ss!",
    first_name: "Alex",
    last_name: "Ivanov",
    phone: "+79990000000"
  })
});
```
:::

## POST /auth/login

Логин пользователя и выпуск пары токенов.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| email | string | yes | Email |
| password | string | yes | Пароль |
| device_name | string | no | Идентификатор устройства |

### Example Response `200`

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",
  "refresh_token": "rfr_1d93d3f6...",
  "token_type": "Bearer",
  "expires_in": 900,
  "user": {
    "id": "usr_9f3a2d",
    "email": "alex@example.com",
    "first_name": "Alex",
    "last_name": "Ivanov"
  }
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Успешный вход |
| 401 | Неверные email/пароль |
| 423 | Пользователь временно заблокирован |

::: warning Warning
После 5 неуспешных попыток входа аккаунт может быть временно заблокирован.
:::

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alex@example.com",
    "password": "S3cureP@ss!",
    "device_name": "web-chrome-mac"
  }'
```
```js [JavaScript]
const response = await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "alex@example.com",
    password: "S3cureP@ss!",
    device_name: "web-chrome-mac"
  })
});
```
:::

## POST /auth/refresh

Обновление `access_token` по `refresh_token`.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| refresh_token | string | yes | Refresh token |

### Example Response `200`

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI...new",
  "refresh_token": "rfr_8cc4f9c2...new",
  "token_type": "Bearer",
  "expires_in": 900
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Токен обновлен |
| 401 | Невалидный refresh token |
| 403 | Токен отозван |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/auth/refresh" \
  -H "Content-Type: application/json" \
  -d '{
    "refresh_token": "rfr_1d93d3f6..."
  }'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/refresh", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ refresh_token: "rfr_1d93d3f6..." })
});
```
:::

## POST /auth/password/forgot

Инициация сброса пароля. На email отправляется токен восстановления.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| email | string | yes | Email зарегистрированного пользователя |

### Example Response `200`

```json
{
  "message": "Password reset instructions sent",
  "ttl_minutes": 20
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Инструкция отправлена |
| 404 | Пользователь не найден |
| 429 | Превышен лимит запросов |

::: tip Note
Ответ может быть одинаковым для существующего и несуществующего email в целях безопасности.
:::

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/auth/password/forgot" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alex@example.com"
  }'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/password/forgot", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email: "alex@example.com" })
});
```
:::

## POST /auth/password/reset

Финальный шаг сброса пароля по reset token.

### Body Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| token | string | yes | Токен из email |
| new_password | string | yes | Новый пароль |
| confirm_password | string | yes | Подтверждение пароля |

### Example Response `200`

```json
{
  "message": "Password has been changed",
  "changed_at": "2026-02-19T10:22:10Z"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Пароль обновлен |
| 400 | Пароли не совпадают |
| 410 | Токен протух или уже использован |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/auth/password/reset" \
  -H "Content-Type: application/json" \
  -d '{
    "token": "rst_92ccde...",
    "new_password": "N3wP@ssword!",
    "confirm_password": "N3wP@ssword!"
  }'
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/password/reset", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    token: "rst_92ccde...",
    new_password: "N3wP@ssword!",
    confirm_password: "N3wP@ssword!"
  })
});
```
:::

## POST /auth/logout

Логаут пользователя и отзыв текущего access token.

### Headers

| Header | Required | Description |
|---|---|---|
| Authorization | yes | `Bearer <access_token>` |

### Example Response `200`

```json
{
  "message": "Logged out successfully"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Успешный логаут |
| 401 | Неавторизован |

::: code-group
```bash [cURL]
curl -X POST "https://api.shop-core.sqzes.szx.su/v1/auth/logout" \
  -H "Authorization: Bearer <access_token>"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/logout", {
  method: "POST",
  headers: {
    Authorization: "Bearer <access_token>"
  }
});
```
:::

## GET /auth/me

Возвращает профиль текущего пользователя.

### Headers

| Header | Required | Description |
|---|---|---|
| Authorization | yes | `Bearer <access_token>` |

### Example Response `200`

```json
{
  "id": "usr_9f3a2d",
  "email": "alex@example.com",
  "first_name": "Alex",
  "last_name": "Ivanov",
  "phone": "+79990000000",
  "roles": ["customer"],
  "created_at": "2026-01-11T07:00:00Z"
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Профиль получен |
| 401 | Токен недействителен |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/auth/me" \
  -H "Authorization: Bearer <access_token>" \
  -H "Accept: application/json"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/auth/me", {
  method: "GET",
  headers: {
    Authorization: "Bearer <access_token>",
    Accept: "application/json"
  }
});
```
:::
