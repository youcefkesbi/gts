# GTS Travel

Arabic RTL website for **GTS Travel / للسياحة والأسفار** (Hajj & Umrah, Algeria).

## Features

- Public feedback form (no login): clients pick a travel group and answer trip-quality questions.
- Admin panel: shared staff password (`ADMIN_PASSWORD`), nested view question → group → answers, and group management.

## Local development

```bash
npm install
ADMIN_PASSWORD='your-local-password' env -u DATABASE_URL npm run dev
```

Without `DATABASE_URL`, the app uses file-backed PGlite and applies `migrations/*.sql` automatically.

Admin login is disabled until `ADMIN_PASSWORD` is set (no hardcoded fallback).

## Publish notes

- `cursor-app.json` requests Postgres (`DATABASE_URL` set by the host).
- Bind secret `ADMIN_PASSWORD` for staff login.
- Publish as a **public** app so pilgrims can open the form without Cursor accounts.
