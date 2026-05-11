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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
