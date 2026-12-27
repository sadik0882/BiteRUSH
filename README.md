# BiteRUSH

Bilingual food ordering application built with Express and SQLite.

## Run locally

Requirements: Node.js 24.

```bash
npm ci
```

Copy `.env.example` to `.env`, then configure SMTP settings if you want email OTP delivery. For local-only testing, `OTP_DEV=1` prints OTPs in the server terminal.

```bash
npm start
```

Open `http://localhost:3000`.

## Deploy to Render

This repository includes `render.yaml` for a Render Node web service. It configures:

- Node.js 24
- `npm ci` as the build command
- `npm start` as the start command
- `/health` as the health check
- A 1 GB persistent disk mounted at `/var/data`
- SQLite database path `/var/data/biterush.db`

### Deploy

1. Push the contents of this project folder to a GitHub repository.
2. In Render, choose **New +** then **Blueprint** and connect that repository.
3. Render reads `render.yaml`. Review the service and disk settings, then deploy.
4. In the Render service's Environment settings, add `SMTP_USER` and `SMTP_PASS` (and `SMTP_HOST` / `SMTP_PORT` if needed) for email OTP. Add `SMS_API_URL` if using an SMS provider. Add `ANTHROPIC_API_KEY` only if you want the optional AI assistant.
5. Do not set `OTP_DEV=1` in production. Do not upload `.env`, database files, or `node_modules` to GitHub.

**Important:** The included Render configuration uses a paid Starter web service because SQLite needs a persistent disk. The database file is created automatically on first startup. Keep `DB_PATH=/var/data/biterush.db` and do not remove the disk after deployment, or the app's user and order data will be lost.

## Health check

After deployment, open `/health` on your Render service URL. It should return:

```json
{"status":"ok"}
```
