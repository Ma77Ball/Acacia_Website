# Personal website

A [Next.js](https://nextjs.org) personal site with a warm, botanical theme and a
sticky-sidebar layout (name + nav on the left, content on the right).

## Edit the site

Almost everything is driven from **one file**:

- `app/(site)/content.tsx` — the `PROFILE` config (name, tagline, email, résumé
  link, bio) plus the `ABOUT`, `EDUCATION`, `EXPERIENCE`, and `INVOLVEMENT` data.
  Replace the placeholder values here and the whole site updates.
- `app/globals.css` — theme colors (the warm-botanical palette lives in `:root`,
  with a dark variant under `html[data-theme="dark"]`).
- `app/layout.tsx` — fonts and the browser-tab title/description.

Add the photo at `public/portrait.svg` (or swap it for a `.jpg`/`.webp` and
update the `src` in `app/(site)/page.tsx`). Drop the résumé at `public/resume.pdf`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build

```bash
npm run build && npm run start
```

## Deploy

The repo includes a `Dockerfile`, so it can be built and served on any host
(Vercel, a VPS, a container platform, etc.). Point the host at this repo and run
the standard Next.js build. (The previous owner's homelab/webhook deploy has been
removed — set up hosting for the new domain.)
