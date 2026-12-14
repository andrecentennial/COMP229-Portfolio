# COMP229 Portfolio — Andre' Blake

A full-stack portfolio built across COMP229 Assignments 1–4 using React, Express, MongoDB Atlas, Mongoose, JWT authentication, automated tests and CI.

## Project status

This repository is the working implementation. See `docs/ASSIGNMENT-CHECKLIST.md` for the assignment requirements and evidence still needed. Never commit `.env`, database credentials, JWT secrets, or real user passwords.

## Structure

- `client/` — React + Vite portfolio
- `server/` — Express API, Mongoose models, JWT auth and role-based access
- `docs/` — setup and submission evidence checklist
- `.github/workflows/` — CI checks

## Local setup

1. Install Node.js LTS.
2. In `server/`, copy `.env.example` to `.env`, add your MongoDB Atlas URI and a long random JWT secret, then run `npm install` and `npm run dev`.
3. In `client/`, run `npm install` and `npm run dev`.
4. Never commit `.env`. PowerShell users can use `npm.cmd` if script execution blocks `npm.ps1`.

See `docs/SETUP.md` for full instructions.