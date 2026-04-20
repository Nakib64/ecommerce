# HypeFly – API Documentation

> **Server:** `http://localhost:3001/api`
> **Stack:** NestJS · Prisma ORM · PostgreSQL · Cloudinary · JWT (HttpOnly Cookie)
> **Last Updated:** 2026-03-29

---

## Table of Contents

1. [Server Configuration](#1-server-configuration)
2. [Authentication](#2-authentication)
3. [Products](#3-products)
4. [Collections](#4-collections)
5. [FAQs](#5-faqs)
6. [Image Upload](#6-image-upload)
7. [Not Yet Implemented – APIs Needed Next](#7-not-yet-implemented--apis-needed-next)
8. [Security Gaps to Fix](#8-security-gaps-to-fix)
9. [Error Reference](#9-error-reference)
10. [Environment Variables](#10-environment-variables)
11. [Data Models Reference](#11-data-models-reference)
12. [Implementation Status Tracker](#12-implementation-status-tracker)

---

## 1. Server Configuration

| Property | Value |
| :--- | :--- |
| **Base URL** | `http://localhost:3001/api` |
| **Global Prefix** | `/api` |
| **Port** | `3001` (env: `PORT`) |
| **CORS Origin** | `http://localhost:3000` (env: `FRONTEND_URL`) |
| **Cookie** | `cookie-parser` enabled |
| **Validation** | Global `ValidationPipe` — `whitelist: true`, `forbidNonWhitelisted: true`, `transform: true` |

---

## 2. Authentication

Auth uses **JWT tokens stored in an `HttpOnly` cookie** named `access_token`. Token expiry: **7 days**. Strategy: `passport-jwt`.

---

### `POST /api/auth/register`

Register a new user account.

**Body** (`application/json`)

```json
{
  "email": "user@example.com",
  "password": "secret123",
  "full_name": "John Doe"
}
```

| Field | Type | Required | Rule |
| :--- | :--- | :--- | :--- |
| `email` | string | Yes | Valid email format |
| `password` | string | Yes | Min 6 characters |
| `full_name` | string | No | Optional display name |

**Response `201 Created`**

```json
{
  "access_token": "<jwt_string>",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "USER"
  }
}
```

> NOTE: The register handler calls login() internally and returns the token in the body, but does NOT set the Set-Cookie header. The frontend must call POST /api/auth/login after registration to establish the cookie session.

| Status | Reason |
| :--- | :--- |
| `400` | Validation failed |
| `409` | Email already registered |

---

### `POST /api/auth/login`

Authenticate with credentials. Sets the `access_token` HttpOnly cookie.

**Body** (`application/json`)

```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

**Response `200 OK`**

```json
{
  "access_token": "<jwt_string>",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "USER"
  }
}
```

**Cookie set on response:**

```
Set-Cookie: access_token=<jwt>; HttpOnly; SameSite=Strict; Max-Age=604800
```

> `Secure` flag is only set when `NODE_ENV=production`.

| Status | Reason |
| :--- | :--- |
| `400` | Validation failed |
| `401` | Wrong email or password |

---

### `POST /api/auth/logout`

Clear the session cookie. No body needed.

**Response `200 OK`**

```json
{ "message": "Logged out successfully" }
```

**Effect:** Clears the `access_token` cookie via `response.clearCookie()`.

---

### `GET /api/auth/me` — NOT YET IMPLEMENTED

> Required by the frontend to check login state on app init. See Section 7.

---

## 3. Products

**Base path:** `/api/products`

---

### `GET /api/products`

Fetch a paginated, searchable list of products.

**Query Parameters**

| Param | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `page` | number | `1` | Page number |
| `limit` | number | `10` | Items per page |
| `search` | string | — | Partial match on name/description |
| `sort` | string | — | e.g. `price_asc`, `price_desc`, `name_asc` |

**Response `200 OK`**

```json
[
  {
    "id": 1,
    "name": "Air Jordan 1 Retro High OG",
    "slug": "air-jordan-1-retro-high-og",
    "price": "219.99",
    "original_price": "249.99",
    "description": "...",
    "images": ["https://res.cloudinary.com/..."],
    "tags": ["SALE", "HOT"],
    "is_featured": true,
    "is_sale": true,
    "stock_quantity": 42,
    "created_at": "2026-03-21T10:00:00.000Z"
  }
]
```

---

### `GET /api/products/:slug`

Get a single product by its unique slug.

**Path Param:** `:slug` — unique URL identifier (e.g. `air-jordan-1-retro-high-og`)

**Response `200 OK`** — Single product object (same shape as above).

| Status | Reason |
| :--- | :--- |
| `404` | No product with that slug |

---

### `POST /api/products`

Create a new product with images uploaded to Cloudinary.

> **Content-Type: `multipart/form-data`** — NOT JSON (images are file attachments).
> Max **10 images** per product (field name: `images`).

**Form Fields**

| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `name` | string | Yes | Product name |
| `slug` | string | Yes | Unique, URL-safe identifier |
| `description` | string | Yes | Full description |
| `price` | string (number) | Yes | Parsed to Number server-side |
| `original_price` | string (number) | No | Pre-sale price |
| `stock_quantity` | string (number) | No | Defaults to `0` |
| `tags` | string | No | Comma-separated: `"SALE,HOT"` |
| `is_featured` | string | No | `"true"` or `"false"` |
| `is_sale` | string | No | `"true"` or `"false"` |
| `images` | File[] | No | Up to 10 image files |

**Response `201 Created`** — Newly created product object.

> **SECURITY WARNING:** No auth guard on this endpoint. Currently anyone can create products. Fix in Section 8.

---

## 4. Collections

**Base path:** `/api/collections`

---

### `GET /api/collections`

List all collections (without their products).

**Response `200 OK`**

```json
[
  {
    "id": 1,
    "name": "New Arrivals",
    "slug": "new-arrivals",
    "description": "The latest drops.",
    "image_url": "https://res.cloudinary.com/..."
  }
]
```

---

### `GET /api/collections/:slug`

Get a single collection with its paginated products.

**Path Param:** `:slug`

**Query Parameters**

| Param | Type | Default |
| :--- | :--- | :--- |
| `page` | number | `1` |
| `limit` | number | `10` |

**Response `200 OK`**

```json
{
  "id": 1,
  "name": "New Arrivals",
  "slug": "new-arrivals",
  "description": "...",
  "image_url": "https://res.cloudinary.com/...",
  "products": [
    {
      "product_id": 1,
      "collection_id": 1,
      "product": { }
    }
  ]
}
```

| Status | Reason |
| :--- | :--- |
| `404` | Collection not found |

---

### `POST /api/collections`

Create a new collection with an optional cover image.

> **Content-Type: `multipart/form-data`**. Upload field name: `image` (single file).

**Form Fields**

| Field | Type | Required |
| :--- | :--- | :--- |
| `name` | string | Yes |
| `slug` | string | Yes |
| `description` | string | No |
| `image` | File | No |

**Response `201 Created`** — Newly created collection object.

> **SECURITY WARNING:** No auth guard on this endpoint. Fix in Section 8.

---

## 5. FAQs

**Base path:** `/api/faqs`

---

### `GET /api/faqs`

Returns all active FAQs where `is_active = true`. No pagination.

**Response `200 OK`**

```json
[
  {
    "id": 1,
    "question": "What is your return policy?",
    "answer": "We accept returns within 30 days...",
    "is_active": true,
    "created_at": "2026-03-21T10:00:00.000Z"
  }
]
```

---

## 6. Image Upload

Image uploads are handled via Cloudinary. To maintain a clean asset hierarchy, images are automatically organized into folders based on their entity type.

**Cloudinary Folder Structure:**

| Entity | Folder Path |
| :--- | :--- |
| **Products** | `ecommerce/[category_slug]/[product_slug]/` |
| **Collections** | `ecommerce/collections/[collection_slug]/` |
| **Banners** | `ecommerce/banners/[banner_type]/` |
| **Global Logo** | `ecommerce/settings/logo/` |
| **General** | `ecommerce/general/` |

---

### `POST /api/upload/image`

Upload a single image to the `ecommerce/general/` folder. Use this for one-off assets.

> **Content-Type: `multipart/form-data`**. Field name: `file`.

---

## 7. Banners

Banners are used for the homepage Hero section and category sliders.

### `GET /api/banners`

Fetch all active banners.

**Query Parameters**

| Param | Type | Description |
| :--- | :--- | :--- |
| `type` | `HERO` \| `SECTION_SLIDER` | Filter by banner placement |

**Response `200 OK`**

```json
[
  {
    "id": 1,
    "image_url": "https://res.cloudinary.com/...",
    "category_name": "Summer Collection",
    "category_link": "/collections/summer",
    "type": "HERO",
    "display_order": 1
  }
]
```

---

## 8. Not Yet Implemented – APIs Needed Next

These endpoints are required by the frontend and admin panel but have no controller or service built yet.

---

### 8.1 Auth

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/auth/me` | GET | HIGH | Get current user session |

---

### 8.2 User Dashboard

All routes require `JwtAuthGuard` (any logged-in user).

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/user/profile` | PATCH | HIGH | Update full_name or email |
| `/api/user/addresses` | GET | HIGH | List all saved addresses |
| `/api/user/addresses` | POST | HIGH | Add a new address |
| `/api/user/addresses/:id` | PATCH | MED | Update an address |
| `/api/user/addresses/:id` | DELETE | MED | Remove an address |
| `/api/user/wishlist` | GET | HIGH | Get wishlist products |
| `/api/user/wishlist` | POST | HIGH | Toggle product in/out of wishlist |
| `/api/user/orders` | GET | HIGH | Get order history |
| `/api/user/orders/:id` | GET | MED | Get single order details |

---

### 8.3 Orders & Checkout

| Endpoint | Method | Auth | Priority | Description |
| :--- | :--- | :--- | :--- | :--- |
| `/api/orders` | POST | JWT (USER) | HIGH | Place a new order |
| `/api/orders/validate-promo` | POST | JWT (USER) | MED | Validate a promo code |

---

### 8.4 Reviews

| Endpoint | Method | Auth | Priority |
| :--- | :--- | :--- | :--- |
| `/api/products/:slug/reviews` | GET | Public | MED |
| `/api/products/:slug/reviews` | POST | JWT (USER) | MED |

---

### 8.5 Admin Panel

All routes require `JwtAuthGuard` + `RolesGuard(ADMIN)`. If not, a `403 Forbidden` will be thrown.

#### 📊 Analytics & Reporting

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/analytics/summary` | GET | HIGH | Global snapshot metrics |
| `/api/admin/analytics/charts/:type.svg?period=7days` | GET | MED | Dynamic SVG bar charts |

#### 📦 Products Catalog

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/products` | POST | HIGH | Upload to `ecommerce/[category]/[product]/` |
| `/api/admin/products/:id` | PATCH | HIGH | Update existing product / append images |
| `/api/admin/products/:id` | DELETE | HIGH | Permanently remove a product |

#### 📁 Collections

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/collections` | POST | HIGH | Upload to `ecommerce/collections/[slug]/` |
| `/api/admin/collections/:id` | PATCH | HIGH | Update category cover |
| `/api/admin/collections/:id` | DELETE | MED | Remove a category |

#### 📜 Orders Processing

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/orders` | GET | HIGH | All orders, filterable by status |
| `/api/admin/orders/:id` | PATCH | HIGH | Update fulfillment status |

#### 🖼️ Banners Management

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/banners` | GET | MED | List all banners |
| `/api/admin/banners` | POST | MED | Create banner (Upload to `ecommerce/banners/[type]/`) |
| `/api/admin/banners/:id` | PATCH | MED | Update banner details/image |
| `/api/admin/banners/:id` | DELETE | MED | Remove banner |

**`POST /api/admin/banners` Form-Data:**
- `image`: File
- `category_name`: string
- `category_link`: string
- `type`: `HERO` \| `SECTION_SLIDER`
- `display_order`: number

#### ⚙️ Global Architecture & Settings

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/settings` | GET | HIGH | Read configuration |
| `/api/admin/settings` | PATCH | HIGH | Update settings (Handles `logo` file upload) |

#### 🧭 Navigation & FAQs

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/navigation` | GET | MED | Public: Get navigation |
| `/api/admin/navigation` | POST | MED | Modify Mega Menu tree |
| `/api/admin/faqs` | POST | MED | Update FAQs |

#### 🏷️ Promos & Discounts

| Endpoint | Method | Priority | Description |
| :--- | :--- | :--- | :--- |
| `/api/admin/promo-codes` | POST | LOW | Instantiate a discount |

---

## 9. Error Reference

Standard NestJS error format:

```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

---

## 10. Data Models Reference

### Enums

```
Role         → USER | ADMIN
OrderStatus  → PENDING | PROCESSING | SHIPPED | DELIVERED | CANCELLED
BannerType   → HERO | SECTION_SLIDER
```

### Models

| Model | Key Fields |
| :--- | :--- |
| `GlobalSettings` | `logo_url`, `navbar_bg_color`, `topbar_text`, `footer_address`, `social_links` |
| `Banner` | `image_url`, `category_name`, `category_link`, `type`, `display_order` |
| `Product` | `name`, `slug`, `price`, `images[]`, `tags[]`, `stock_quantity` |
| `Collection` | `name`, `slug`, `image_url` |
| `User` | `email`, `full_name`, `role` |

---

## 11. Implementation Status Tracker

| Feature | Status |
| :--- | :--- |
| `POST /api/auth/register` | Live |
| `POST /api/auth/login` | Live |
| `GET /api/products` | Live |
| `POST /api/admin/products` | Live (Structured Folders) |
| `GET /api/collections` | Live |
| `POST /api/admin/collections` | Live (Structured Folders) |
| `GET /api/banners` | Live |
| `POST /api/admin/banners` | Live (Structured Folders) |
| `PATCH /api/admin/settings` | Live (Supports Logo Upload) |
| `POST /api/upload/image` | Live (General Folder) |
| Auth guards on mutations | Fix Pending |
| User dashboard / Orders | Pending |
