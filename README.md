# CareSync - Telehealth and Specialist Care Booking

CareSync connects patients with verified medical specialists. Patients search doctors, pick a consultation slot, pay and track appointments. Doctors manage their schedule and earnings. Admins verify doctors and monitor the platform.

## Live Site
https://caresync-client-gules.vercel.app

API: https://caresync-server-y88z.onrender.com (free plan, the first request can take up to a minute)

## Test Credentials
| Role | Email | Password |
|---|---|---|
| Admin | admin@caresync.com | Admin@1234 |
| Doctor | doctor@caresync.com | Doctor@1234 |
| Patient | patient@caresync.com | Patient@1234 |

## Key Features
- Role-based login for Patient, Doctor and Admin (JWT)
- Doctor search with department, fee and city filters and pagination
- Slot booking with double-booking prevention
- Doctor dashboard: slots, patient queue, earnings analytics
- Patient dashboard: appointments, cancel, rating
- Admin dashboard: doctor verification, suspend, platform analytics, transactions
- AI Health Assistant (Gemini) with safety disclaimers
- Contact form with support tickets, profile page with image upload

## Local Setup
1. `npm install`
2. Create `.env.local`:
3. `npm run dev` (needs the server repo running)

Server repo: caresync-server

## Payment
The server integrates the SSLCommerz sandbox. While the sandbox was unreachable, the app uses a built-in payment simulation page (clearly labelled) with the same success, fail and cancel flow, transaction ids and receipts.

## Notes
Doctor registration numbers (DEMO-xxxx), partner centers and feedback are sample data. Payment runs in sandbox simulation mode (PAYMENT_MODE=demo on the server) because the SSLCommerz sandbox was not reachable from the developer network; the real SSLCommerz code is in the server repo.
