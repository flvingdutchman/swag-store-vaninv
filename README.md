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

There's also client-side component with Add to Cart button that looks to the availability value. Cart features will check availability one more time before adding sending request to the API.

To enable the component's actions cart functionality will implement corresponding server action.

### Cart Functionality

For the Cart I decided to stick to server first approach. So all the cart requests are proxied via my server api. Also because I don't want to expose the token to the client. Sometimes we have commercial solutions that are integrated directly from the client (but not the case).

To handle session we use httpOnly cookie so the JS can't access it, and it's sent automatically but the browser with all API requests.

We use sameSite: "strict" because we don't land users from external sources and we don't send requests to other origins, where this cookie can be needed.

Cart Status in the header now streamed from the backend.

For simplicity I use React server actions to execute cart actions. It comes with a little trade-off, however. The API is convenient and seamless, but with every action the `refresh()` is executed that forces whole UI to re-render. For our demo task it's okay, but in real life it makes sense to add some state wrapper like context api to update components without server-side re-rendering.

On the Cart page approach is the same.

Cart actions validate stock one more time before adding/changing items. The logic always validate full requested amount because I assume that stock doesn't change until the order is submitted and items are not yet reserved. Also this comes with a trade-off because the user could add some items to the cart, and keep there for 10 days, but the availability can change meanwhile. But that requires addinional handling which is OOO for our task.

### Search

For search I choose hybrid approach. As the search page is using query string to restore state it makes sense to load initial products on the server.

But when use performs search the request is sent from the client side and re-rendered on the client. In real-life I assume that popular searches are cached on the search engine side. So i don't cache anything for search functionality. There's loading component used for better UX and transition api to suspend the component.

It's worth to mention that we usually use search engine for product listings, but as it was not in scope of task, for the sake of time

# 🔒 Protected File — DO NOT MODIFY

- NEVER modify this file.
- NEVER suggest edits to this file.
- NEVER overwrite this file.
- If a task appears to require changes to this file, STOP and proceed without modifying it.
