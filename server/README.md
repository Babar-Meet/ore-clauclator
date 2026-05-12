# Clash of Clans Equipment Proxy

This server proxies the Clash of Clans API and exposes a minimal endpoint for the frontend.
On Vercel, the same endpoint is available at `/api/equipment` via the serverless function in `api/equipment.mjs`.

- `GET /api/equipment?tag=QYUJYJQ8C`

It normalizes tags (accepts with or without `#`), calls the Clash API, and returns:

```
[{ "name": "Barbarian Puppet", "level": 12, "maxLevel": 18 }, ...]
```

## Setup

1. Create a Clash of Clans API token and allowlist the server IP.
2. Copy `.env.example` to `.env` and fill in `COC_API_TOKEN`.
3. Start the server:

```
node server/index.mjs
```

## Env Vars

- `COC_API_TOKEN`: required; Supercell API token
- `COC_ALLOWED_ORIGINS`: optional; comma-separated list for CORS
- `COC_API_BASE`: optional; default `https://api.clashofclans.com/v1`
- `PORT`: optional; default `8787`
