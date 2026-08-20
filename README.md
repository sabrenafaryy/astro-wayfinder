# Wayfinder & Co. — Website

The website for **Wayfinder & Co.**, a luxury travel advisor. Built on Astro + TinaCMS,
deployed to Cloudways. Optimized for the two things this site needs: **SEO** (static HTML,
fast loads) and **client editability** (Tracy logs in and edits her own text/photos — no code).

- **Astro** → builds to plain static HTML in `dist/`. Top-tier SEO, instant loads.
- **TinaCMS** → visual editor at `/admin`; edits save as commits to this repo.
- **Deploy** → push to `main` → GitHub Action builds → `deploy` branch → Cloudways serves it.

The site reads content from `src/content/` and does **not** depend on Tina to build — Tina is
purely the editing layer.

> Built from the Safary client-site starter, then customized for Wayfinder & Co.
> This repo is the live site, not the reusable template.

---

## Where the editable content lives

| File | What it holds |
|---|---|
| `src/content/settings/site.json` | Business name, email, brand color, main button |
| `src/content/pages/home.json` | Homepage copy + per-page SEO title & description |
| `src/content/tiers/*.md` | The three planning tiers (Essentials / Signature / Blueprint) |
| `src/content/testimonials/*.md` | Client reviews |
| `src/content/resources/*.md` | Resources / lead-magnet guides |
| `public/images/travel/` | Site photography (swap the files, keep the names) |

To make more things editable: add the field to the content file, to `src/content.config.ts`
(so Astro reads it), and to `tina/config.ts` (so it appears in the editor).

---

## Local development

```bash
npm install
npm run dev        # Tina editor + Astro → http://localhost:4321 (edit at /admin)
npm run dev:astro  # site only (no Tina) — always works
npm run build:astro  # production static build to dist/ (no Tina needed)
npm run preview      # serve the production build locally
```

Local mode needs no cloud credentials. For a production build with the live editor,
put your Tina values in `.env` (see `.env.example`) and run `npm run build`.

---

## Going live (one-time setup)

1. Push this repo to GitHub.
2. Create a Tina Cloud project (app.tina.io) pointed at this repo → copy the **Client ID**
   and generate a read-only **Token**.
3. Add two GitHub Actions secrets: `TINA_PUBLIC_CLIENT_ID` and `TINA_TOKEN`.
4. Point Cloudways Git deployment at the `deploy` branch.
5. Connect the domain, and invite Tracy in Tina Cloud as an **Editor**.

Then: Tracy edits at `/admin` → saves → GitHub Action rebuilds → Cloudways serves it live.
