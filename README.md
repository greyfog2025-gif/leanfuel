# LeanFuel v0.1 — MERN Stack

Personal nutrition tracker with **separate frontend and backend** for easy deployment.

| Folder | Stack | Deploy to |
| --- | --- | --- |
| `frontend/` | React + TypeScript + Vite (PWA) | **Vercel** |
| `backend/` | Node.js + Express + MongoDB Atlas | **Render** |

## Prerequisites

- Node.js 18+
- MongoDB Atlas cluster (already configured)

## Quick start (local)

1. **Install dependencies**

   ```powershell
   cd "C:\Users\TECH SOLUTIONS\Desktop\leanfuel"
   npm run install:all
   ```

2. **Environment** — `.env` is already set at the project root with your Atlas URI.  
   The backend uses **Google DNS (8.8.8.8 / 8.8.4.4)** before connecting so MongoDB Atlas works behind company firewalls.

3. **Run both apps**

   ```powershell
   npm run dev
   ```

   - Frontend: http://localhost:5173  
   - Backend API: http://localhost:5000/api/health  

   In local dev, Vite proxies `/api` → backend (no `VITE_API_URL` needed).

## Folder structure

```text
leanfuel/
├── frontend/     React PWA → deploy to Vercel
├── backend/      Express API → deploy to Render
├── .env          MongoDB Atlas + local settings (not committed)
└── package.json  Root dev scripts
```

> Old `client/` and `server/` folders can be deleted once nothing is locking them.

## Deploy backend → Render

1. Push this repo to GitHub.
2. On [Render](https://render.com): **New → Web Service** → connect repo.
3. Set **Root Directory** to `backend`.
4. **Build command:** `npm install`  
   **Start command:** `npm start`
5. Add environment variables:

   | Key | Value |
   | --- | --- |
   | `MONGODB_URI` | `mongodb+srv://greyfog2025_db_user:...@cluster0.aairugh.mongodb.net/leanfuel?retryWrites=true&w=majority` |
   | `NODE_ENV` | `production` |
   | `USER_ID` | `personal` |
   | `CLIENT_URL` | Your Vercel URL (e.g. `https://leanfuel.vercel.app`) |
   | `FRONTEND_URL` | Same Vercel URL (optional duplicate for CORS) |

6. Copy your Render URL, e.g. `https://leanfuel-api.onrender.com`

## Deploy frontend → Vercel

1. On [Vercel](https://vercel.com): **New Project** → import same repo.
2. Set **Root Directory** to `frontend`.
3. **Framework:** Vite (auto-detected)
4. Add environment variable:

   | Key | Value |
   | --- | --- |
   | `VITE_API_URL` | `https://leanfuel-api.onrender.com/api` |

5. Deploy. Then update Render `CLIENT_URL` / `FRONTEND_URL` to your Vercel URL and redeploy backend if CORS blocks requests.

## Connect Vercel ↔ Render

```text
Browser → Vercel (frontend)
              ↓  VITE_API_URL
         Render (backend /api)
              ↓  MONGODB_URI
         MongoDB Atlas
```

## API endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/data` | Load all data |
| PUT | `/api/settings` | Update goals |
| POST | `/api/meals` | Add meal |
| DELETE | `/api/meals/:dateKey/:mealId` | Delete meal |
| PATCH | `/api/water` | Update water |
| GET | `/api/export` | Export backup |
| POST | `/api/import` | Import backup |
| POST | `/api/reset` | Reset data |

## Corporate firewall / DNS

The backend sets DNS servers to **8.8.8.8** and **8.8.4.4** before connecting to Atlas so `mongodb+srv://` SRV lookups work when your company network blocks default DNS.

## Security note

Rotate your MongoDB password if it was shared in chat. Never commit `.env` to Git.
