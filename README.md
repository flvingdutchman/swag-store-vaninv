# SWAG Store Certification project by Vasily Vanin

This project is coded by Codex with human (Vasily) in the loop.
This document explains my architectural decisions for every page and component where appropriate. I was doing some experiments that are not required for the certification, but needed for my production project, that's why you can find some security and cache-invalidation stuff here. Hope that's okay.

## Pages

### Homepage

The homepage consists of three components:

- Hero Section: static server component with CTA, generated on the server, cached
- Promotional Banner: dynamic component, uses suspense while data is loading, it's not cached
- Featured Products: dynamic server component, uses cache with "hours" profile

I decided that Promotional Banner should not be cached because it's always random, so it should be reloaded on every page render, however, we don't need to render it on the server every time, so we use suspense with skeleton to maintain good UX and avoid big CLS. That also helps with other core web vitals.

For the Hero Section there were no specific requirements, so I just left it static.

Featured Products are rendered on the server. I decided that they should use cache but revalidated after some time (normally we discuss with stakeholders), but today I assumed that `hours` is sutable profile. Also added a tag to invalidate the cache for featured products. In real life we need it as we schedule product releases.

### Product Detail Page

The product information page is server side rendered, uses cache, uses static generation for the first 100 products (for local builds there's a fallback static value).

For the stock availability I decided to use approach with an island, to retrive information real-time.
There's also client-side component with Add to Cart button that looks to the availability value. For the performance and simplicity sake I don't check availability one more time before adding to the cart (I don't know, maybe the page was open for 10-12 hours and availability has changed, I assume endpoint can validate it), but that's a reasonable trade off.

### Cart Functionality

For the Cart I decided to stick to server first approach. So all the cart requests are proxied via my server api. Also because I don't want to expose the token to the client. Sometimes we have commercial solutions that are integrated directly from the client (but not the case).
To handle session we use httpOnly cookie so the JS can't access it, and it's sent automatically but the browser with all API requests.
We use sameSite: "strict" because we don't land users from external sources and we don't send requests to other origins, where this cookie can be needed.

Cart Status in the header now streamed from the backend.

# 🔒 Protected File — DO NOT MODIFY

- NEVER modify this file.
- NEVER suggest edits to this file.
- NEVER overwrite this file.
- If a task appears to require changes to this file, STOP and proceed without modifying it.
