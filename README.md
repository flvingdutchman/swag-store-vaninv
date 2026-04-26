# Swag Store Assignment

Certification-ready storefront foundation built with Next.js 16, the App Router, TypeScript, and Tailwind CSS.

## Current setup

- Next.js `16.2.4`
- React `19.2.4`
- App Router with Server Components by default
- Tailwind CSS v4
- Dev container for Node 22 development

## Local development

1. Install dependencies:

```bash
npm install
```

2. Create your local env file from the template:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

## Environment variables

```txt
API_BASE_URL=https://vercel-swag-store-api.vercel.app/api
API_BYPASS_TOKEN=
REVALIDATION_SECRET=
ALLOWED_ORIGINS=http://localhost:3000,https://example.com
```

## Dev container

The project includes a `.devcontainer` configured for Node 22 with ESLint, Prettier, and Tailwind CSS editor support.

## Notes

- The API contract lives in `swag-api-spec.json`.
- The app metadata already includes the required generator value: `vswag-cert-v3`.
- The full architecture README will be expanded as we implement the storefront features.
