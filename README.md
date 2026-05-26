This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Run tests

End-to-end tests run via Playwright across five device projects
(iPhone 13 (Chromium) / iPad gen 7 (Chromium) / Desktop 1280 / Desktop 1920 / iPhone WebKit).
The dev server is started automatically by `playwright.config.ts`.

**First-time setup** — Playwright doesn't auto-install browsers via pnpm,
so a fresh checkout needs:

```bash
pnpm install
pnpm exec playwright install chromium webkit
```

After that, run the tests:

```bash
pnpm test:e2e                  # full matrix — slow on Windows
pnpm test:e2e:mobile           # iPhone 13 (Chromium + WebKit) only
pnpm test:e2e:ui               # interactive UI mode
```

Most page-level specs (`nav.spec.ts`, `enquiry-form.spec.ts`,
`visual.spec.ts`) ship as skipped scaffolds and unskip as their owning
phases land — see `docs/plan.md#phase-9b` for the matrix.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment

The site is a **static export** (`next.config.ts` → `output: "export"`) deployed to **GitHub Pages** via `.github/workflows/deploy.yml`. Every push to `main` triggers a build + publish.

### Required secrets

Add these in **Settings → Secrets and variables → Actions** on the GitHub repo:

| Secret | What it is | Who creates it |
|---|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key. Routes contact-form submissions to Salomé's email. | Salomé creates the key at [web3forms.com](https://web3forms.com) using her own email, then sends it to Beka who pastes it into GitHub Secrets. |

The key is baked into the static JS bundle at build time and is therefore visible to anyone who inspects the network request. This is fine because Web3Forms is designed for static-site usage — **enable the domain restriction** in their dashboard so the key only works from `playerjourneyai.com`. Combined with the form's client-side honeypot, that's the spam defence.

### Custom domain

The workflow writes `out/CNAME` = `playerjourneyai.com` on every build. DNS at the registrar should point at GitHub Pages (the four A records 185.199.108.153 / 109.153 / 110.153 / 111.153, plus a `www` CNAME → `<username>.github.io`). Pages settings → Custom domain enforces HTTPS once the certificate is provisioned (~10 min after DNS resolves).

### Contact form

The `/contact` form is rendered client-side and posts directly to Web3Forms — there is no Node server in production. See `components/forms/enquiry-form.tsx` for the request shape (`subject`, `from_name`, `replyto`, plus the form fields).
