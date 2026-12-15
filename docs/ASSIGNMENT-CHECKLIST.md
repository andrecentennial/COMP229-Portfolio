# COMP229 A1–A4 implementation and submission checklist

## Assignment 1 — React portfolio
- [x] Six sections: Home, About, Projects, Education, Services, Contact
- [x] Navigation, responsive layout, custom text logo, résumé download placeholder
- [x] Contact form with client-side validation and API integration
- [ ] Add a suitable professional headshot and a real PDF résumé
- [ ] Replace any project descriptions that do not match completed work; add genuine screenshots
- [ ] Run locally, capture required screenshots, deploy, and record the live URL

## Assignment 2 — Express, MongoDB and Mongoose
- [x] Express API and Mongoose models for contacts, projects, qualifications and users
- [x] CRUD endpoints for contacts, projects and qualifications
- [x] MongoDB database name: Portfolio
- [ ] Add Atlas connection string to server/.env (never commit it)
- [ ] Run API locally and verify every CRUD route with Postman or Thunder Client

## Assignment 3 — Authentication and roles
- [x] Signup/signin/signout endpoints with bcrypt password hashing and JWT
- [x] Protected write routes; admin-only create/update/delete
- [x] Public read routes and React sign-in/sign-up forms
- [ ] Create the first admin securely using the seed script and local environment variables
- [ ] Verify user vs admin permissions with separate test accounts

## Assignment 4 — Testing, performance, deployment and CI/CD
- [x] Vitest + React Testing Library component test
- [x] Cypress E2E starter test
- [x] GitHub Actions CI workflow (frontend tests, build, Cypress; backend auth/role tests)
- [x] Backend tests: 9 node:test + supertest checks for signup, signin, 401/403/admin access
- [x] Production build scripts and performance-conscious Vite build
- [ ] Install dependencies and run unit, E2E and production build checks locally
- [ ] Capture Cypress recording/video and screenshots from actual runs
- [ ] Deploy frontend and backend; configure production environment variables and Atlas network access
- [ ] Verify live site and APIs; add actual URLs here
- [ ] Create a feature branch, make a visible UI update, merge it to main, and capture before/after screenshots

## Submission evidence
- [ ] GitHub repository URL: https://github.com/andrecentennial/COMP229-Portfolio
- [ ] Live application URL: pending deployment
- [ ] Word document containing genuine screenshots, test evidence, and deployment details
- [ ] ZIP of final source code (excluding node_modules and secrets)

> Do not submit checkboxes as completed unless the work was run and evidence was captured. Do not include real passwords, tokens, or Atlas credentials in Git.
