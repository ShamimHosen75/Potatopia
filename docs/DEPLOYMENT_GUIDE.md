# Deployment guide

Static SPA, no server needed.

```
npm ci
npm run build        # outputs dist/
npm run preview      # local check
```

## Environment
Copy `.env.example` → `.env` (or set in the host's dashboard):
- `VITE_WHATSAPP_NUMBER` digits only, e.g. `8801XXXXXXXXX`. Empty = WhatsApp buttons disabled, copy fallback shown.
- `VITE_NEWSLETTER_ENDPOINT` optional POST endpoint `{ email }`. Empty = sign-up disabled.

## Vercel
`vercel.json` is included (build `npm run build`, output `dist`, long cache for `/assets`, one week for `/images`). Import the repo in Vercel, add the env vars, deploy a preview first.

## Netlify
`netlify.toml` is included (same build/output).

## Before going public
Replace demo prices and data, set the WhatsApp number, update `canonical`, `og:url`, `robots.txt` and `sitemap.xml` if the domain is not potatopia.com, add privacy/terms pages, and run Lighthouse on the deployed URL.

Nothing has been deployed from this work; deployment needs the owner's go-ahead.
