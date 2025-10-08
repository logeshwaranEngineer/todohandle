# Todo Frontend (React Native CLI)

## Quick start
1. Install dependencies: `npm install`
2. Start Metro: `npm start`
3. In another terminal, run app:
   - Android: `npm run android`
   - iOS: `npm run ios`


# ToDo Application - React Native (TS) + NestJS (TS)

## Overview
Simple ToDo application built with:
- Backend: NestJS (TypeScript) — REST API, in-memory persistence
- Frontend: React Native (TypeScript) — mobile UI to create, toggle, delete ToDos

## Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- For frontend: React Native CLI / Android Studio or Xcode if testing on simulator/device
- (Optional) Expo if you prefer to run via Expo

## Setup

### Backend
1. `cd backend`
2. `npm install`
3. `npm run start:dev`
4. API will run at `http://localhost:3000` (or your machine IP)

### Frontend
1. `cd frontend`
2. `npm install`
3. Update API base url in `src/api/todoApi.ts` if necessary:
   - Android emulator: `http://10.0.2.2:3000`
   - iOS simulator: `http://localhost:3000`
   - Physical device: `http://MotoG34>:3000`
4. Run:
   - `npm run ios` or `npm run android` (or `npx react-native run-android` / `run-ios`)

## API Endpoints
- `GET /todos` — list todos
- `POST /todos` — create todo (`{ title: string, description?: string }`)
- `PUT /todos/:id` — update todo
- `DELETE /todos/:id` — delete todo

## Notes
- Data is stored in memory; restarting the backend clears todos.
- Validation enforced for `title` on create.
