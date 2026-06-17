# GrowthPilot AI

Production-oriented SaaS scaffold for small businesses to create websites, generate marketing content, manage leads, automate support, analyze performance, and generate quotations or invoices.

## Stack

- Frontend: React, TypeScript, Tailwind CSS, React Query, React Router
- Backend: Django, Django REST Framework, PostgreSQL
- Auth: JWT with refresh token rotation, OAuth-ready settings
- Payments: Stripe and Paystack-ready configuration
- Deployment: Docker, Nginx

## Run Locally

```bash
cp .env.example .env
docker compose up --build
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:8000/api/v1/`

Nginx: `http://localhost:8080`

## Backend Setup Without Docker

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Frontend Setup Without Docker

```bash
cd frontend
npm install
npm run dev
```

## Notes

The repository includes the production architecture and UI/API skeleton. Integrations that need vendor credentials, such as OpenAI, Claude, Stripe, Paystack, S3, Cloudinary, Google OAuth, CAPTCHA, and email delivery, are represented by configuration placeholders and extension points.
