# Ethiocybersecurity web preview

The React/Vite app hosts the supplied dashboard prototype from
`apps/web/public/prototype.html`.

## Run locally

```sh
cd apps/web
npm ci
npm run dev
```

## Deploy to Cloudflare Pages

Create a Pages project named `ethiocybersecurity-web` with `main` as its
production branch. Add these repository Actions secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Pushing to `main` builds the web app and deploys it to Pages. If either secret
is missing, the workflow builds the app and skips deployment with a warning.

The Edge Proxy Worker is not deployed by this workflow because its source entry
point (`apps/edge-proxy/src/index.ts`) is not included in the supplied project.
