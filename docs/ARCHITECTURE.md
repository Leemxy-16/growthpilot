# GrowthPilot AI Architecture

GrowthPilot AI is organized as a monorepo with a React frontend, Django REST API, PostgreSQL database, and Nginx edge proxy.

## Frontend

- React, TypeScript, Tailwind CSS, React Router, React Query.
- Public website routes include home, pricing, about, contact, terms, privacy, login, and register.
- Authenticated workspace routes include dashboard, content studio, website builder, leads, AI assistant, analytics, invoices, billing, and settings.
- Components are intentionally small and reusable.

## Backend

- Django 5 and Django REST Framework.
- JWT authentication via SimpleJWT with short-lived access tokens and refresh token rotation.
- Custom user model supports role-based access for super admin, business owner, and team member.
- Domain apps: accounts, organizations, billing, AI, CRM, websites, invoicing, analytics, audit.

## Security Baseline

- Argon2 password hashing.
- Password complexity validation.
- API throttling for anonymous, authenticated, auth, and AI endpoints.
- CSRF, secure cookies, HSTS, X-Frame-Options, and content type hardening configured.
- Audit event model for login, password, billing, and user action tracking.
- Nginx security headers and CSP baseline.

## Production Work Still Required

- Add migrations after dependency installation.
- Implement email verification, CAPTCHA provider, account lockout enforcement, OAuth callback flow, and 2FA enrollment.
- Replace placeholder AI generation service with OpenAI and optional Claude provider adapters.
- Add Stripe and Paystack webhook handlers with idempotency keys.
- Add object storage upload views for S3 or Cloudinary.
- Add test suite and CI pipeline.
