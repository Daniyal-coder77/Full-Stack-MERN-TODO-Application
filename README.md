# Backend – Login & Signup

Node.js + Express API with JWT-based authentication. Includes a React frontend in `frontend/`.

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

Dev (auto-restart on file changes):

```bash
npm run dev
```

Server runs at `http://localhost:3000` (or `PORT` env var).

## API

### Signup – `POST /auth/signup`

**Body (JSON):**
- `email` (required)
- `password` (required, min 6 characters)
- `name` (optional)

**Example:**
```bash
curl -X POST http://localhost:3000/auth/signup -H "Content-Type: application/json" -d "{\"email\":\"user@example.com\",\"password\":\"secret123\",\"name\":\"Jane\"}"
```

**Success (201):** `{ "message", "user": { "id", "email", "name" }, "token" }`

---

### Login – `POST /auth/login`

**Body (JSON):**
- `email` (required)
- `password` (required)

**Example:**
```bash
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"user@example.com\",\"password\":\"secret123\"}"
```

**Success (200):** `{ "message", "user": { "id", "email", "name" }, "token" }`

---

### Current user – `GET /auth/me`

**Headers:** `Authorization: Bearer <token>`

**Success (200):** `{ "user": { "id", "email", "name", "createdAt" } }`

---

### Health – `GET /health`

**Success (200):** `{ "status": "ok" }`

## Data

Users are stored in `data/users.json`. Set `JWT_SECRET` in production.

## React frontend

From project root, run the backend then the frontend:

```bash
npm start
# in another terminal:
cd frontend && npm install && npm run dev
```

Open http://localhost:5173 for login/signup and protected home.
