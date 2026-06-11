# Deploying to Hostinger (Node.js app)

This repo is structured like a lightweight **Node.js app** so it deploys cleanly
on Hostinger — the same pattern as the `headlights` project.

## How it works

```
/                  ← Hostinger Node.js app root
  server.js        ← tiny Node server that serves /public (no dependencies)
  package.json     ← start: node server.js · engines node >=18 · NO build framework
  public/          ← the PREBUILT static site (committed) — this is what visitors see
  .htaccess        ← fallback so it also works as plain static hosting
/source/           ← the Next.js project (develop + build here)
```

Hostinger only runs `npm install` (installs nothing — there are no dependencies)
then `npm start` → `node server.js`. It never builds Next.js, so the old
`npm error Invalid Version:` cannot happen.

## Hostinger setup (one time)

In hPanel → **Advanced → Node.js** (or "Setup Node.js App"):

- **Application root:** the repo folder (where `server.js` and `package.json` are)
- **Application startup file:** `server.js`
- **Node version:** 18 or newer
- Then **Run NPM Install**, and **Start/Restart** the app.

If you deploy via Git, point Hostinger at this repo's `main` branch and restart
the app after each pull.

## Making changes

Edit the site in `/source`, then regenerate `/public`:

```bash
npm run rebuild     # builds /source and copies the result into /public
git add -A && git commit -m "update site" && git push
```

(Run `npm install` once inside `/source` first if you haven't.)

On Hostinger, restart the Node app (or let Git auto-deploy) to serve the new files.

### Automatic builds (optional)

`.github/workflows/deploy.yml` rebuilds `/public` on GitHub whenever you push
changes under `/source`, and commits the result back. With Git deployment
enabled on Hostinger, your edits in `/source` flow to production automatically.

## Local preview

```bash
node server.js              # serves /public exactly like Hostinger  → http://localhost:8080
# or, for live editing with hot reload:
cd source && npm run dev    # Next.js dev server → http://localhost:3000
```

## Routes

`/` (landing) · `/portal` (Client Portal demo) · `/admin` (ERA Admin demo).
`trailingSlash` is on, so `server.js` resolves `/portal` → `public/portal/index.html`.

> ⚠️ `/portal` and `/admin` are **demos** — no authentication, database or access
> control yet. Add those before using real data.
