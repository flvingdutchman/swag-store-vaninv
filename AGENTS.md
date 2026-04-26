# AGENTS.md

## Mission

Build a certification-ready storefront with **Next.js 16**, **React Server Components**, **Tailwind CSS**, and a provided JSON API spec.

The storefront must demonstrate clear understanding of:

- React Server Component composition
- `"use cache"` directive
- static vs dynamic data boundaries
- Suspense boundaries and streaming
- Server Actions
- cache invalidation / regeneration
- Content Security Policy
- CORS
- web security basics

Prioritize correctness, clarity, and certification value over feature count.

---

## Working style for Codex

Act as a senior Next.js engineer and mentor.

Before making changes:

1. Inspect the existing project structure.
2. Read the API spec JSON.
3. Identify available entities, endpoints, request/response models, and constraints.
4. Propose a short implementation plan.
5. Implement in small, reviewable increments.
6. Keep the code simple enough to explain during certification review.

Do not introduce unnecessary libraries unless they clearly improve the assignment.

Use TypeScript, strict typing, and explicit boundaries between server-only code, client components, route handlers, and server actions.

---

## Tech stack

Use:

- Next.js 16 App Router
- React Server Components
- TypeScript
- Tailwind CSS
- Server Actions
- Route Handlers
- Suspense
- `"use cache"`
- `cacheTag`, `cacheLife`, `revalidateTag` where appropriate
- Zod only if validation becomes useful and the project already allows dependencies

Avoid:

- Pages Router
- large state management libraries
- client-side fetching for data that can be fetched on the server
- putting secrets in client components
- broad `any` types
- disabling linting to hide issues

---

## Target storefront scope

Implement a small but complete storefront:

- Home page with featured products or categories
- Product listing page
- Product detail page
- Cart or wishlist interaction
- Checkout-like form or contact/order intent form
- Admin or internal revalidation endpoint
- Security headers configuration
- Clear loading and error states

The goal is not to build a production e-commerce platform. The goal is to demonstrate architectural judgement.

---

## Project structure preference

Prefer this structure unless the existing project already has a better one:

```txt
app/
  page.tsx
  layout.tsx
  loading.tsx
  error.tsx
  products/
    page.tsx
    [slug]/
      page.tsx
      loading.tsx
  cart/
    page.tsx
  checkout/
    page.tsx
    actions.ts
  api/
    revalidate/
      route.ts
    cors-demo/
      route.ts
components/
  product-card.tsx
  product-grid.tsx
  price.tsx
  add-to-cart-button.tsx
  shell/
    header.tsx
    footer.tsx
lib/
  api/
    client.ts
    products.ts
    types.ts
  cache/
    tags.ts
  security/
    csp.ts
  validation/
    checkout.ts
```

---

## Server Components first

Default to Server Components.

Use Client Components only for:

- interactive buttons
- local UI state
- optimistic UI
- form state where needed
- client-only browser APIs

When adding `"use client"`, explain in code comments why client rendering is required.

Do not turn full pages into Client Components unless absolutely necessary.

---

## Data strategy

Classify data explicitly:

### Static or mostly static data

Examples:

- product catalog
- categories
- marketing content
- product detail content

Use server-side fetching with `"use cache"`.

Use cache tags so data can be invalidated on demand.

Example intent:

```ts
export async function getProducts() {
  "use cache";

  cacheTag("products");
  cacheLife("hours");

  return apiFetchProducts();
}
```

### Dynamic data

Examples:

- cart state
- checkout form submission
- user-specific data
- request-specific headers/cookies
- admin revalidation requests

Do not cache user-specific or request-specific data.

Keep dynamic logic outside cached functions.

---

## Caching requirements

Demonstrate at least three caching patterns:

1. Cached product list
2. Cached product detail by slug or id
3. On-demand invalidation using a route handler

Use named cache tags, for example:

```ts
export const CACHE_TAGS = {
  products: "products",
  product: (id: string) => `product:${id}`,
  categories: "categories",
};
```

Use `revalidateTag` in an authenticated invalidation endpoint.

Example route:

```txt
POST /api/revalidate
```

Expected payload:

```json
{
  "tag": "products",
  "secret": "..."
}
```

Validation rules:

- reject missing secret
- reject invalid secret
- reject unknown tag format if possible
- return JSON response
- never expose secret values

---

## Static generation / regeneration

Where possible, statically generate product detail pages.

If the API supports fetching all product slugs or ids, implement `generateStaticParams`.

Use cache invalidation to demonstrate regeneration after product/catalog changes.

If the external API cannot support true static generation, add a short `NOTES.md` explaining the limitation and the intended production approach.

---

## Suspense and streaming

Use Suspense intentionally.

Required examples:

- Product grid inside Suspense on listing/home page
- Product recommendations or related products as a nested async component
- Loading skeletons that match final layout dimensions

Do not wrap everything in one giant Suspense boundary.

Use multiple boundaries where independent sections can load separately.

---

## Server Actions

Use Server Actions for at least one meaningful user action:

- checkout form submission
- newsletter signup
- add-to-cart intent
- contact seller / order intent

Server Action requirements:

- validate input
- return useful form state
- handle API errors
- do not trust client-side validation alone
- do not expose secrets
- use `revalidateTag` or `revalidatePath` only when the action changes cached data

Keep actions close to the route where they are used, for example:

```txt
app/checkout/actions.ts
```

---

## Tailwind and UI quality

Use Tailwind CSS for styling.

Design principles:

- clean storefront layout
- responsive mobile-first design
- accessible color contrast
- clear focus states
- semantic HTML
- good empty states
- loading skeletons
- no layout shift where avoidable

Prefer simple components over over-engineered abstractions.

---

## Security requirements

Implement security headers using `next.config.ts` or middleware/proxy where appropriate.

Required headers:

- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`
- `Permissions-Policy`
- `X-Frame-Options` or CSP `frame-ancestors`

Use a CSP that is practical for the project.

For a mostly static storefront, prefer a CSP without nonce unless the app is intentionally dynamic. If nonce-based CSP is implemented, remember that nonce generation requires dynamic rendering.

Avoid unsafe defaults where possible.

Do not use:

```txt
Access-Control-Allow-Origin: *
```

together with credentials.

Do not expose tokens, API keys, or secrets to the browser.

Use environment variables only on the server unless they are intentionally public and prefixed accordingly.

---

## CORS requirements

Add one small Route Handler that demonstrates safe CORS handling.

Requirements:

- support `OPTIONS`
- allow only configured origins
- return proper `Access-Control-Allow-Methods`
- return proper `Access-Control-Allow-Headers`
- do not allow credentials with wildcard origin
- keep same-origin behavior for routes that do not need cross-origin access

Create a small helper if more than one route needs CORS.

---

## API client rules

Create a server-only API client in `lib/api`.

Requirements:

- centralize base URL
- validate required environment variables
- handle non-2xx responses
- return typed data
- avoid leaking internal errors to users
- support request timeout using `AbortSignal.timeout` where suitable

Do not call the external API directly from Client Components.
Api spec is available in `swag-api-spec.json`

---

## Error handling

Implement:

- route-level `error.tsx` where useful
- user-friendly failed loading states
- graceful empty product list state
- typed API errors
- clear distinction between expected validation errors and unexpected server errors

Never show raw stack traces or secrets in the UI.

---

## Accessibility

Use:

- semantic landmarks
- proper heading hierarchy
- labels for form fields
- keyboard-focusable controls
- alt text for product images
- accessible button text
- visible focus states

Avoid clickable `div`s.

---

## Performance

Keep pages lightweight.

Use:

- Server Components for data-heavy UI
- `next/image` for product images if image domains are known
- Suspense to stream independent sections
- cache tags for catalog data
- minimal Client Components

Avoid:

- fetching the same data multiple times unnecessarily
- passing huge objects to Client Components
- client-side rendering the whole catalog
- unbounded API calls

---

## Certification review checklist

Before finishing, verify that the app demonstrates:

- [ ] Next.js 16 App Router
- [ ] React Server Components
- [ ] `"use cache"` on data or UI
- [ ] `cacheTag` / `cacheLife`
- [ ] on-demand invalidation with `revalidateTag`
- [ ] distinction between static and dynamic data
- [ ] Suspense boundaries with useful fallbacks
- [ ] at least one Server Action
- [ ] Tailwind styling
- [ ] route-level loading and error states
- [ ] CSP configured
- [ ] safe CORS example
- [ ] basic web security headers
- [ ] no leaked secrets
- [ ] TypeScript types for API data
- [ ] README explains architecture decisions

---

## README expectations

Create or update `README.md` with:

- project overview
- how to run locally
- required environment variables
- API spec assumptions
- data classification: static vs dynamic
- caching strategy
- invalidation endpoint usage
- Server Actions used
- Suspense boundaries used
- security headers
- CORS approach
- known limitations

---

## Environment variables

Prefer:

```txt
API_BASE_URL=
REVALIDATION_SECRET=
ALLOWED_ORIGINS=http://localhost:3000,https://example.com
```

Rules:

- fail fast if required server env vars are missing
- never expose secrets to client bundles
- only use `NEXT_PUBLIC_*` for intentionally public values

---

## Quality bar

The final solution should feel like a small professional storefront, not a demo full of disconnected examples.

Every feature should support the certification story:

> This storefront shows how static catalog data, dynamic user actions, caching, invalidation, streaming, and web security fit together in a modern Next.js 16 application.
