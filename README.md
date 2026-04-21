# Railway Management System

Full-stack Railway Management System web app inspired by an OOP college project.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: SQLite

## OOP Mapping
- `Train`: train name, source, destination
- `Passenger`: name, passenger ID, age
- `Ticket`: extends `Train`, composes `Passenger`, and adds ticket number, seat number, coach, fare

## Project Structure
- `client/` - React frontend
- `server/` - Express backend
- `database/` - SQLite database file (`railway.db`)

## Backend API
- `POST /api/book` - Book new ticket
- `GET /api/tickets` - Get all booked tickets
- `GET /api/ticket/:id` - Get ticket by ticket number or DB id
- `DELETE /api/ticket/:id` - Cancel a ticket by ticket number or DB id

## Features Implemented
- Home page with navigation
- Book Ticket page with validation and booking form
- View Ticket page with printable ticket card and PDF download
- All Bookings admin page
- Cancel Ticket page
- Toast notifications for success/error
- Ticket numbers auto-generate from `1001`
- SQLite persistence

## Setup Instructions

### 1) Install dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### 2) Start backend
```bash
cd server
npm run dev
```
Backend runs on `http://localhost:5000`.

### 3) Start frontend
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Notes
- Fare is auto-calculated in backend (`server/src/fare.js`) using source, destination, and coach.
- You can customize station distance logic in `fare.js`.

## Deploy (Easy Method)

### Backend on Render
1. Push this repo to GitHub.
2. Open [Render Dashboard](https://dashboard.render.com/).
3. Click **New +** -> **Blueprint**.
4. Connect your GitHub repo and select this project.
5. Render will use `render.yaml` automatically and create:
   - Web service from `server/`
   - Persistent disk mounted at `/var/data` for SQLite
6. After first deploy, open service **Environment** and set:
   - `CORS_ORIGINS=https://your-frontend-domain.vercel.app`
7. Copy backend URL (example `https://railway-management-api.onrender.com`).

### Frontend on Vercel
1. Open [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New...** -> **Project** and import this repo.
3. Set **Root Directory** to `client`.
4. Add environment variable:
   - `VITE_API_BASE_URL=https://your-render-backend-url/api`
5. Deploy.

### Final Check
- Open frontend URL
- Book a ticket
- Check `/bookings` page
- Cancel using ticket number
