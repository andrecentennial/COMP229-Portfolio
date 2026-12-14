# Local setup

## Requirements
- Node.js 22 LTS recommended
- MongoDB Atlas cluster or local MongoDB
- Git

## Backend
1. Open a terminal in `server`.
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI` to the connection string for the Atlas database `Portfolio`.
4. Set `JWT_SECRET` to a long random secret.
5. Run `npm install`, then `npm run dev`.

The API listens on port 3000 by default. Health check: `GET /api/health`.

## Frontend
1. Open a second terminal in `client`.
2. Copy `.env.example` to `.env`.
3. Run `npm install`, then `npm run dev`.
4. Open the Vite URL shown in the terminal.

## Admin account
Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in the server environment, then run `npm run seed:admin`. The password is hashed before storage. Change the initial admin password after first sign-in.

## Windows PowerShell
If PowerShell blocks the npm.ps1 script, use `npm.cmd` and `npx.cmd` (for example, `npm.cmd install`).

## Security
Never commit `.env`, Atlas URIs, JWT secrets, or real passwords. Only `.env.example` belongs in Git. In production, set environment variables in the hosting provider dashboard.
