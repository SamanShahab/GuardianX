# GuardianX — Green / Black Edition

GuardianX is a React + Vite frontend with an Express + MongoDB backend. The original green-black visual theme, dashboard layout, navigation, security-tool pages, and admin sections are retained. Account registration and sign-in use the backend API.

## Project structure
- `frontend/` — React and Vite frontend
- `backend/` — Express API, MongoDB, authentication and admin endpoints

## Requirements
- Node.js 20 LTS or newer
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas database

## 1. Configure the backend
Open a terminal in the project folder:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set:
- `MONGODB_URI` to your local MongoDB URI or private Atlas connection string
- `JWT_SECRET` to a unique random string of at least 32 characters
- `ADMIN_PASSWORD` to a strong unique password (at least 12 characters)

Do not share or commit `backend/.env`.

## 2. Create the first administrator
In the backend terminal, run:

```bash
npm run seed:admin
```

The admin email and name are read from `backend/.env`. The password is the value of `ADMIN_PASSWORD`.

## 3. Start the backend
```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health` to confirm it is running.

## 4. Configure and start the frontend
Open a second terminal:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env` if you need to change the API URL. Then run:

```bash
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Accounts
- Register a normal user through **Create an account** on the sign-in screen.
- Sign in as administrator using the credentials configured in `backend/.env` before running `npm run seed:admin`.
- Admin-only pages and user-only pages are protected by role checks. The backend also checks administrator permissions for admin API endpoints.

## Notes
- The security scanner screens and other dashboard areas retain their current frontend implementation. Their actual threat-detection integrations are not included in the authentication/database foundation.
- Password reset and external threat-intelligence integrations are not configured.
- Never upload `.env` files or publish database credentials, JWT secrets, or admin passwords.