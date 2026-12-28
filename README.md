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
model evaluation safeguards, candidate intelligence sources, open-source
integrations, module lifecycle, and production acceptance gates. The frontend
centralizes the five display classes (0 Safe, 1 Phishing, 2 Malware, 3 Spam,
4 Defacement) and their colors. This is not yet a shared API/database/model
contract: those services and schemas do not exist in this repository. Roadmap
references are not claims of certification, production deployment, or live
integrations. GitHub Pages is static and cannot host FastAPI, PostgreSQL, Redis,
or persistent security services.

URL analysis, scores, local feature signals, host details, feed examples,
sample records, and dashboard metrics in the current prototype are illustrative
heuristics or synthetic data; they are not model probabilities, validated
inference, external intelligence, or real operational telemetry. There is no
production inference API, PostgreSQL scan history, authenticated backend,
connected threat-intelligence feeds, or enforcement service. The Python ML API
directory currently has no API implementation; the proposed routes and scan
schemas in the roadmap are contract examples, not running endpoints. The
`.env.example` contains starter settings only. A copied IDS/IPS rule is not
installed or applied, so the preview/not-applied state must remain until real
services and end-to-end checks replace it. The roadmap's sample IOC is
fictional and provider links are references only. Any future URL-fetching
service must use isolated workers and strict SSRF protections; consequential
blocking actions require an authorized, audited policy workflow.

The roadmap also includes a proposed 14-item production acceptance checklist.
Its unchecked, disabled items are requirements to verify, not a test result or
claim that production readiness has been achieved.

Generated IDS/IPS examples are also review-only. Suricata examples are scoped
to `$HOME_NET` → `$EXTERNAL_NET`, include separate HTTP Host and TLS SNI rules,
and use alert-only actions with distinct SIDs from the local 1,000,000+ range.
Operators must check local SID collisions, variable definitions, and rule
ordering, then validate in their own environment (for example with
`suricata -T`) before an approved staged reload. Enforcement actions require
separate authorization and change control. TLS SNI matching does not decrypt
HTTPS. The iptables tab shows generic NFQUEUE inspection wiring—not a hostname
block—and includes fail-open and rollback cautions. The RPZ tab shows an
example passthru or sinkhole record only. No firewall, sensor, or resolver
configuration is changed by the website; direct-IP and QUIC-wide rules are
intentionally not generated because they require environment-specific testing.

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
