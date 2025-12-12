# ATS Fullstack Starter (TypeScript + React + Express + Prisma)

Monorepo containing a lightweight Applicant Tracking System starter.

## Tech stack
- Backend: Node.js, Express, TypeScript, Prisma v7, SQLite (dev)
- Frontend: React + TypeScript + Vite, Material UI, Axios, @hello-pangea/dnd
- Uploads: Multer, stored under `backend/src/uploads`

## Project structure
```
ats-fullstack/
  backend/           # Express + Prisma API
  frontend/          # React + MUI UI with Kanban
```

## Environment variables
- `backend/env.example`  
  - `DATABASE_URL="file:./dev.db"`  
  - `PORT=4000`
- `frontend/env.example`  
  - `VITE_API_URL=http://localhost:4000/api`

## Local development
Backend:
```bash
cd ats-fullstack/backend
npm install
cp env.example .env
npx prisma generate --config ./prisma/prisma.config.ts
npx prisma db push --config ./prisma/prisma.config.ts
npm run dev
```

Frontend:
```bash
cd ats-fullstack/frontend
npm install
cp env.example .env
npm run dev
```

Open the UI at http://localhost:3000 and the API at http://localhost:4000/api.

## API surface (REST)
- `GET /api/jobs` | `POST /api/jobs` | `GET/PUT/DELETE /api/jobs/:id`
- `POST /api/apply` (multipart/form-data) — public application submission
- `GET /api/applications` | `GET /api/applications/:id` | `PATCH /api/applications/:id/status`
- `GET /api/candidates` | `GET /api/candidates/:id`

## Deployment checklist
- Use Postgres in production; set `DATABASE_URL` accordingly and re-run Prisma commands with `--config prisma/prisma.config.ts`.
- Configure CORS origins for your frontend host.
- Deploy backend (Render/Fly/Heroku) and frontend (Vercel/Netlify). Set `VITE_API_URL` to the deployed backend URL.


