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
npm run build     # static export to ./out
```

The site is a static export (`output: "export"` in `next.config.mjs`), so it has
no server. The contact form submits to [Web3Forms](https://web3forms.com), which
forwards messages to the registered inbox; set the key in `.env.local` as
`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` for local testing.

## Deploy (GitHub Pages, automatic)

`.github/workflows/deploy.yml` builds the static export and publishes it to
GitHub Pages on every push to `main` — no other host needed. One-time setup:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Secrets and variables → Actions →** add `WEB3FORMS_ACCESS_KEY`
   (the free key from web3forms.com) so the contact form works.
3. **Settings → Pages → Custom domain:** `acaciafaucett.com`, then point the
   domain's DNS at GitHub Pages. The `public/CNAME` file keeps it set.

After that, `git push` → the workflow builds and deploys automatically.
