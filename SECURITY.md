# Security

## Reporting a problem

Please do not open a public issue for a security problem.
Use **Report a vulnerability** on this repository's **Security** tab, which sends a private report to the maintainers.

## What this project contains

- A static website (Vite + React). It has no server code, database, login or payment handling.
- No API keys, tokens or passwords. None are needed to build or run it.
- Business contact details shown on the site (address, phone, Instagram) are public by design and live in `src/config/business.js`.

## Rules for contributors

- Never commit `.env` files, credentials, tokens or private keys. `.gitignore` excludes `.env` and `.env.*`; only `.env.example`, which holds placeholders, is tracked.
- `SITE_URL` is the only build setting and is not secret.
- Production builds do not emit source maps. Keep it that way unless there is a reason to change it.
- Run `npm audit` before releasing and keep dependencies current.
- If a secret is ever committed, treat it as exposed: revoke or rotate it first. Deleting the file in a later commit does not remove it from Git history.
