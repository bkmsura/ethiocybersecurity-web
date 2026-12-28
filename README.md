# Ethiocybersecurity web app

The React/Vite app hosts the dashboard prototype from
`apps/web/public/prototype.html`. The public GitHub Pages site is
https://bkmsura.github.io/ethiocybersecurity-web/.

On a supported browser, open the public site over HTTPS and choose **Install
app** (or **Add to Home Screen**) to install it. The app includes a web
manifest, app icons, and a service worker for offline access to cached pages
and assets. Features that require a live API need an API server configured.

## Platform roadmap and current capabilities

The dashboard's **International Roadmap** section describes a staged
threat-detection and protection plan, recommended standards, URL-analysis and
model evaluation safeguards, candidate intelligence sources, and open-source
integrations. These are planning references, not claims of certification,
production deployment, or live integrations. The GitHub Pages deployment is
static and cannot host FastAPI, PostgreSQL, Redis, or persistent security
services.

URL analysis, sample dashboards, and generated IDS/IPS rules in the current
prototype are illustrative and are not connected to a production threat
intelligence, SOC, or enforcement service. A copied rule is not installed or
applied. Label and verify capabilities before presenting them as operational.
The roadmap's sample IOC is fictional; its provider links are references only.
Any future URL-fetching service must use isolated workers and strict SSRF
protections, and consequential blocking actions require an authorized policy
workflow.

## Run locally

```sh
cd apps/web
npm ci
npm run dev
```

The dashboard styling is compiled locally as part of the dev/build commands, so
the preview does not need a runtime Tailwind CDN or remote fonts.

To create a portable static preview bundle, run `npm run build:preview` from
`apps/web`. The resulting `dist-preview` folder can be extracted anywhere and
served with a static web server.

## Deploy to GitHub Pages

The `Deploy web app to GitHub Pages` workflow builds the app and deploys it
when changes are pushed to `main`. It can also be started manually from the
repository's Actions tab. The Pages site is configured to be public.
