# Smart Inventory Frontend

Multi-tenant SaaS Inventory Management System — Next.js frontend.

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui (initialized, add components as needed)
- NextAuth.js v5 (Auth.js) with Keycloak provider

## Prerequisites

- Node.js 20+
- npm 10+
- Backend infrastructure running (PostgreSQL + Keycloak)

## Quick Start

### 1. Start backend infrastructure first

```bash
cd ../backend
docker-compose up -d
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start dev server

```bash
npm run dev
```

Open `http://localhost:3000`. You'll be redirected to Keycloak for login.

### Seed Users

| Email | Password | Role | Tenant |
|---|---|---|---|
| admin@demo.com | password123 | ADMIN | demo-tenant-001 |
| user@demo.com | password123 | USER | demo-tenant-001 |

## Environment Variables

Copy `.env.local` and adjust for your environment:

| Variable | Description | Default |
|---|---|---|
| `NEXTAUTH_URL` | App URL | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | Auth session secret | dev value |
| `AUTH_KEYCLOAK_ID` | Keycloak client ID | `inventory-app` |
| `AUTH_KEYCLOAK_SECRET` | Keycloak client secret | `inventory-app-secret` |
| `AUTH_KEYCLOAK_ISSUER` | Keycloak realm URL | `http://localhost:8180/realms/inventory-saas` |
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8080` |

## Docker

Build and run with Docker:

```bash
docker-compose up --build
```
