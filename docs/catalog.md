# Catalog API

Раздел для работы с категориями, карточками товаров, брендами и фильтрами.

- Base path: `/catalog`
- Public methods: yes (кроме кастомных цен пользователя)

::: tip Note
Поисковые и фильтрационные методы поддерживают пагинацию через `page` и `limit`.
:::

## GET /catalog/categories/tree

Возвращает дерево категорий с вложенностью.

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| include_empty | boolean | no | Включать пустые категории |
| max_depth | number | no | Максимальная глубина дерева |

### Example Response `200`

```json
{
  "categories": [
    {
      "id": "cat_engine",
      "name": "Двигатель",
      "slug": "engine",
      "children": [
        {
          "id": "cat_filters",
          "name": "Фильтры",
          "slug": "filters",
          "children": []
        }
      ]
    }
  ]
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Дерево получено |
| 400 | Некорректные параметры |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/catalog/categories/tree?include_empty=false&max_depth=3"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/catalog/categories/tree?include_empty=false&max_depth=3");
```
:::

## GET /catalog/products/search

Полнотекстовый поиск по товарам с пагинацией.

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| q | string | yes | Поисковая строка |
| category_id | string | no | Фильтр по категории |
| brand_id | string | no | Фильтр по бренду |
| in_stock | boolean | no | Только в наличии |
| page | number | no | Номер страницы |
| limit | number | no | Размер страницы (до 100) |
| sort | string | no | `relevance`, `price_asc`, `price_desc`, `newest` |

### Example Response `200`

```json
{
  "items": [
    {
      "id": "prd_1001",
      "sku": "BOSCH-0-451-103-336",
      "name": "Масляный фильтр Bosch",
      "brand": "Bosch",
      "price": 1190,
      "currency": "RUB",
      "stock": 18
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 154
  }
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Результаты поиска |
| 400 | Ошибка в query параметрах |

::: warning Warning
Для `q` короче 2 символов API может вернуть ошибку `400`.
:::

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/catalog/products/search?q=oil+filter&brand_id=br_bosch&page=1&limit=20&sort=relevance"
```
```js [JavaScript]
const url = new URL("https://api.shop-core.sqzes.szx.su/v1/catalog/products/search");
url.searchParams.set("q", "oil filter");
url.searchParams.set("brand_id", "br_bosch");
url.searchParams.set("page", "1");
url.searchParams.set("limit", "20");
url.searchParams.set("sort", "relevance");
await fetch(url);
```
:::

## GET /catalog/products/{productId}

Детальная карточка товара.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| productId | string | yes | Идентификатор товара |

### Example Response `200`

```json
{
  "id": "prd_1001",
  "sku": "BOSCH-0-451-103-336",
  "name": "Масляный фильтр Bosch",
  "description": "Высокопроизводительный фильтр для бензиновых двигателей.",
  "price": 1190,
  "currency": "RUB",
  "stock": 18,
  "brand": {
    "id": "br_bosch",
    "name": "Bosch"
  },
  "images": [
    "https://cdn.shop-core.sqzes.szx.su/products/prd_1001/1.jpg"
  ],
  "attributes": [
    { "code": "thread", "name": "Резьба", "value": "M20x1.5" },
    { "code": "height", "name": "Высота", "value": "86 мм" }
  ]
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Товар найден |
| 404 | Товар не найден |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/catalog/products/prd_1001"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/catalog/products/prd_1001");
```
:::

## GET /catalog/filters/attributes

Возвращает доступные фильтры атрибутов для категории.

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| category_id | string | yes | Идентификатор категории |
| brand_id | string | no | Ограничение по бренду |

### Example Response `200`

```json
{
  "category_id": "cat_filters",
  "attributes": [
    {
      "code": "diameter",
      "name": "Диаметр",
      "type": "select",
      "values": ["65 мм", "76 мм", "80 мм"]
    },
    {
      "code": "height",
      "name": "Высота",
      "type": "range",
      "min": 50,
      "max": 120,
      "unit": "мм"
    }
  ]
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Фильтры получены |
| 404 | Категория не найдена |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/catalog/filters/attributes?category_id=cat_filters"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/catalog/filters/attributes?category_id=cat_filters");
```
:::

## GET /catalog/brands

Список брендов с опциональным поиском.

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| q | string | no | Поиск по названию бренда |
| page | number | no | Номер страницы |
| limit | number | no | Размер страницы |

### Example Response `200`

```json
{
  "items": [
    {
      "id": "br_bosch",
      "name": "Bosch",
      "country": "DE",
      "product_count": 5230
    },
    {
      "id": "br_mann",
      "name": "MANN-FILTER",
      "country": "DE",
      "product_count": 2744
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 312
  }
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Бренды получены |
| 400 | Ошибка параметров |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/catalog/brands?q=bos&page=1&limit=20"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/catalog/brands?q=bos&page=1&limit=20");
```
:::

## GET /catalog/products/{productId}/related

Возвращает список похожих и совместимых товаров.

### Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| productId | string | yes | Идентификатор товара |

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| type | string | no | `similar` или `compatible` |
| limit | number | no | Количество элементов |

### Example Response `200`

```json
{
  "base_product_id": "prd_1001",
  "type": "similar",
  "items": [
    {
      "id": "prd_1002",
      "name": "Масляный фильтр MANN",
      "price": 1290,
      "currency": "RUB",
      "stock": 22
    }
  ]
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Связанные товары получены |
| 404 | Товар не найден |

::: code-group
```bash [cURL]
curl -X GET "https://api.shop-core.sqzes.szx.su/v1/catalog/products/prd_1001/related?type=similar&limit=8"
```
```js [JavaScript]
await fetch("https://api.shop-core.sqzes.szx.su/v1/catalog/products/prd_1001/related?type=similar&limit=8");
```
:::
