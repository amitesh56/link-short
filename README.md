# link-short API

A basic URL shortener API that converts long URLs into short links.
Each short link is generated using nanoid (5-character unique ID).

## Tech Stack
- Node.js, Express
- MongoDB, Mongoose
- JWT Authentication
- nanoid (for short IDs)
- Zod

## Setup
1. Clone the repo
2. Run `npm install`
3. Create `.env` file with `PORT`, `MONGO_URI`, `JWT_SECRET`, `SALT`  
4. Run `npm run dev`

## API Routes

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Login user |

### URL
| Method | Route | Description |
|--------|-------|-------------|
| POST | /link/create-link | Create a short URL |
| GET | /link/:shortcode | Redirect to original URL |

## Example

### Request

```
{
  "originalUrl": "https://example.com"
}
```

### Response

```
{
  "shortUrl": "http://localhost:5000/abc12"
}
```
