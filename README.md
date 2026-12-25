# TaskFlow

A small full-stack task manager built for Jenkins CI/CD practice.

## Requirements
- Node.js 20.19+ (or 22.12+)
- npm

## Project structure
- `frontend/` — React + Vite UI, Vitest tests
- `backend/` — Express REST API, Node.js built-in tests + Supertest

## Run locally

### 1. Backend
```bash
cd backend
npm install
npm run dev
```
Backend: http://localhost:5000  
Health check: http://localhost:5000/api/health

### 2. Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

The frontend calls the backend at `http://localhost:5000`.

## Run tests

Backend:
```bash
cd backend
npm test
```

Frontend:
```bash
cd frontend
npm test
```

## Production build
```bash
cd frontend
npm run build
```
The production files are generated in `frontend/dist`.

## Jenkins practice
Each app has its own `package.json` and independent `install`, `test`, and (frontend) `build` scripts. The backend exposes `npm start` for runtime execution. The data is stored in memory, so tasks reset when the backend restarts.
