# Deploying to Hostinger

This is a **static website** (Next.js static export). Hostinger only needs to
serve plain HTML/CSS/JS files — it must **not** run `npm install` or `next build`.

> The `npm error Invalid Version:` you saw happens when Hostinger tries to build
> the project with its own (old) `npm`. You don't need that step at all.

---

## Option 1 — Manual upload (simplest)

1. Build the site locally:
   ```bash
   npm install
   npm run build
   ```
   This creates an `out/` folder with the finished static site.
2. In Hostinger → **hPanel → File Manager** (or via FTP), open `public_html`.
3. Upload the **contents** of `out/` into `public_html` (not the `out` folder
   itself — the `index.html`, `_next/`, `portal/`, `admin/` etc. should sit
   directly inside `public_html`).

A ready-made zip of `out/` was generated at `~/Downloads/era-site-static.zip`.
You can upload that zip in File Manager and "Extract" it inside `public_html`.

**Important:** if you previously set this up as a "Node.js app" or enabled a Git
auto-build in Hostinger, disable/remove that — it's what runs npm and fails.
Use plain static hosting.

---

## Option 2 — Automatic deploy on every push (recommended)

A GitHub Action (`.github/workflows/deploy.yml`) builds the site on GitHub's
servers and uploads `out/` to Hostinger over FTP. Set it up once:

1. In Hostinger → **hPanel → Files → FTP Accounts**, note your **FTP hostname**,
   **username**, and **password**.
2. In GitHub → your repo → **Settings → Secrets and variables → Actions → New
   repository secret**, add:
   - `FTP_SERVER` — e.g. `ftp.yourdomain.com` (or the IP Hostinger gives)
   - `FTP_USERNAME` — your FTP username
   - `FTP_PASSWORD` — your FTP password
3. If your site is in a subfolder, edit `server-dir` in the workflow (default is
   `/public_html/`).
4. Push to `main` (or run the workflow manually from the **Actions** tab).

From then on, every push builds and deploys automatically — Hostinger never runs
npm.

---

## Routes

- `/`        — landing page
- `/portal`  — Client Portal (demo)
- `/admin`   — ERA Admin (demo)

`trailingSlash` is enabled, so these resolve to `/portal/index.html` etc., which
works on Hostinger's Apache without extra rules.
