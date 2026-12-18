# CARDIO MED — full-stack starter

Professional Uzbek-first medical services directory concept based on the CARDIO MED startup presentation.

## Included
- Responsive Next.js 15 + React + TypeScript frontend
- Home page, doctors, clinics, medical services and appointment-request pages
- Prisma data model for users, clinics, doctors, services and appointments
- PostgreSQL schema
- `GET /api/doctors` with specialty/name search
- `POST /api/appointments` with Zod validation and database persistence
- Seed script for demo clinic and doctors

## Run locally
1. Install Node.js 20+ and PostgreSQL.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`.
3. Run `npm install`.
4. Run `npx prisma generate`.
5. Run `npm run db:push`.
6. Run `npm run db:seed`.
7. Run `npm run dev` and open http://localhost:3000.

## Important production work before launch
This is a strong working starter, not a production-ready medical system. Before public use, add real authentication (secure password hashing, session cookies, role-based authorization), phone/email verification, rate limiting, audit logs, backups, consent and privacy policy, server-side appointment availability/conflict checks, admin moderation, verified clinic data, monitoring, and security review. Never store diagnoses or sensitive medical records until a compliant data-protection design and legal review are complete.

## Demo data
Names, ratings, clinics and prices shown in the interface are sample/demo content and must be replaced with verified partner data. The website is an information and booking-request platform, not a diagnostic or treatment service.
