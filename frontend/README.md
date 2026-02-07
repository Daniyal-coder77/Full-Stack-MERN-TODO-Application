# Frontend – React Login & Signup

React (Vite) app that works with the backend auth API.

## Setup

```bash
npm install
```

## Run (dev)

Start the **backend** first (from project root):

```bash
npm start
```

Then start the frontend:

```bash
npm run dev
```

Open **http://localhost:5173**.  
Sign up or log in; you’ll be redirected to the home page when authenticated.

## Build

```bash
npm run build
npm run preview
```

## API URL

In development, requests go to `/api`, which Vite proxies to `http://localhost:3000`.  
To use a different backend URL, set:

```env
VITE_API_URL=http://localhost:3000
```

Then use that full URL in `src/api/auth.js` or keep using `/api` and ensure the backend is on the same host or CORS is enabled.
