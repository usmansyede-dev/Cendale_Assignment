# Cendale Blog (WordPress to Next.js)

The Cendale blog rebuilt in Next.js 15 (App Router), TypeScript and Tailwind CSS v4.
Posts come from `src/data/posts.json`, which is an export in the WordPress REST API format.

## Running locally

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root URL redirects to `/blog`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also runs lint and type checks) |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript only |

## What's done

**Blog list (`/blog`)**
Every post is shown as a card with image, title, date and excerpt. The grid is 1 column on mobile,
2 on tablet and 3 on desktop. The search box filters by title as you type. The card is a single
reusable component (`PostCard`), and posts with `featured_image: null` get a placeholder.

**Single post (`/blog/[slug]`)**
Shows title, date, category, image and the full content. The page title and meta description come
from the post title and excerpt. Unknown slugs call `notFound()`, which returns a real 404 status
and the custom 404 page. All six posts are generated at build time with `generateStaticParams`.

**Old WordPress links**
`/2024/05/how-to-attest-documents-in-dubai` permanently redirects (308) to
`/blog/how-to-attest-documents-in-dubai`. The rule is in `next.config.ts`.

**Contact form (`/contact`)**
Name, email and message are all required, and the email must be valid. The form posts to
`/api/contact`, which validates again and returns `{ ok: true }`. There's a loading state, a
success message, and an error message if the request fails.

I also added canonical URLs, Open Graph tags, article structured data (JSON-LD), `sitemap.xml`,
`robots.txt`, a "Keep reading" section under each post, and dark mode.

## How some of it works

### WordPress HTML

All the cleanup happens once, in `src/lib/posts.ts`, when the JSON is loaded. Components only
ever receive clean data.

- **Titles and excerpts** are turned into plain text. Tags are stripped first, then entities like
  `&#8211;` are decoded into real characters (`–`). Because they're plain strings, React escapes
  them and they're safe to use in `<title>` and `<meta>`.
- **Post content** stays as HTML, but it goes through `sanitize-html` before it's rendered with
  `dangerouslySetInnerHTML`. That removes scripts, inline event handlers and `javascript:` links.
  The data here is ours, but a CMS export shouldn't be trusted blindly.
- WordPress content has no CSS classes, so the `.wp-content` styles in `globals.css` target plain
  elements (`h2`, `ul`, `ol`, `a` and so on).

### Dates

WordPress dates like `2024-05-12T10:00:00` have no timezone, so JavaScript would read them in
whatever timezone the machine is in. That could make the server and the browser show different
days. `parseWpDate` in `src/lib/format.ts` treats them as UTC, and they're displayed as
`12 May 2024`.

### Redirects

I used `redirects()` in `next.config.ts` instead of middleware. The rule is a fixed pattern, so it
doesn't need code running on every request, and Next.js applies it before routing.
`permanent: true` returns a 308, which search engines treat like a 301. The pattern only matches
`/YYYY/MM/slug` (four digits, then two digits), so it won't catch other routes.

### Contact form errors

The validation rules live in `src/lib/contact.ts`, and both the form and the API route import
them, so they can't drift apart.

- On submit, the form validates first and moves focus to the first invalid field. Once you've
  tried to submit, errors update as you type.
- The API route validates again because anyone can call it directly. Invalid JSON or invalid
  fields return a 400 with a message for each field.
- The form handles three failure cases separately: field errors from the server, any other server
  error, and network failures (for example, being offline). What you typed is kept so you can try
  again.

You can test the API directly:

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Usman","email":"usman@example.com","message":"Hello"}'
```

## Project structure

```
src/
  app/
    blog/page.tsx          list page (server component)
    blog/[slug]/page.tsx   single post, metadata, 404
    contact/page.tsx       contact page
    api/contact/route.ts   POST handler
    not-found.tsx          404 page
    sitemap.ts, robots.ts
  components/
    PostCard.tsx           reusable card
    BlogExplorer.tsx       search + grid (client component)
    PostImage.tsx          image with placeholder fallback
    ContactForm.tsx        form and its states
  lib/
    posts.ts               loads and normalises posts
    html.ts                entity decoding, tag stripping, sanitising
    contact.ts             shared validation
    format.ts              date parsing and formatting
    types.ts               WordPress and app types
  data/posts.json
```

There are three post types. `WPPost` is the raw WordPress shape. `Post` is the cleaned version
the pages use. `PostSummary` is `Post` without the content, so the client-side search doesn't
receive full article bodies.

## What I'd improve with more time

- Fetch posts from the live WordPress API with incremental static regeneration instead of a JSON
  file, and build the redirect list from the real permalink settings.
- Send the contact form for real (Resend or SES), with rate limiting and spam protection.
- Add category pages and pagination, and search excerpts as well as titles.
- Add unit tests for the HTML helpers and the validation, plus Playwright tests for the redirects,
  the 404 page and the form.
- Generate Open Graph images for posts without a featured image.
