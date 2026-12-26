Day 1
2026-12-21
**Hours worked:** 1.5
**Shipped today:** Initialized Next.js (TypeScript, Tailwind CSS) project at `D:\meterline-optimizer`, installed Zod, Recharts, Lucide React, and Vitest (resolved peer dependency conflict with `--legacy-peer-deps`), and created all required root documentation files and folders.
**Learned:** PowerShell script execution policy blocks `npx` by default (`RemoteSigned` fixed it); Google Form checklist uses underscores for filenames and includes `DEVLOG.md` alongside `BUILD_LOG.md`.
**Stuck on:** Nothing blocking now; initial setup is complete.
**Tomorrow:** Configure GitHub Actions CI (`.github/workflows/ci.yml`), verify official pricing for all 6 providers (`PRICING_SOURCES.md`), and build the deterministic cost engine with unit tests.

## Day 2
2026-12-22
**Hours worked:** 1.0
**Shipped today:** Configured GitHub Actions CI (`.github/workflows/ci.yml`), added Vitest configuration (`vitest.config.ts`) and `test` script in `package.json`, and documented provider pricing (`PRICING_SOURCES.md`) and routing tiers (`MODEL_TIERS.md`).
**Learned:** Using `--legacy-peer-deps` in CI ensures consistent installs matching the local Windows environment.
**Stuck on:** Nothing blocking.
**Tomorrow:** Build the deterministic cost engine (`src/lib/`) and write unit tests (`src/__tests__/`) with Vitest.

## Day 3
2026-12-22
**Hours worked:** 1.0
**Shipped today:** Built the model pricing catalog (`src/lib/models.ts`), deterministic cost engine (`src/lib/cost-engine.ts`), and Vitest unit tests (`src/__tests__/cost-engine.test.ts`). Resolved missing `vite` peer dependency and verified all 4/4 unit tests pass.
**Learned:** Installing `vite` and `vite-tsconfig-paths` explicitly is needed when using `--legacy-peer-deps` with Vitest.
**Stuck on:** Nothing blocking.
**Tomorrow:** Build the interactive UI/dashboard to connect the cost engine with user inputs and comparison charts.

## Day 4
2026-12-24
**Hours worked:** 1.0
**Shipped today:** Built the interactive dashboard UI in `src/app/page.tsx` connecting the deterministic cost engine with workload inputs, baseline vs. recommended savings card, tier filter buttons, Recharts bar chart, and a ranked comparison table. Verified live in Chrome on  (all calculations, colors, and rankings match expectations).
**Learned:** Next.js App Router client components (`'use client'`) combined with `useMemo` keep live cost recalculations and Recharts updates fast and responsive.
**Stuck on:** Nothing blocking.
**Tomorrow:** Polish UI (page title metadata, Zod input validation), test production build, and prepare for Vercel deployment.

## Day 5
2026-12-26
**Hours worked:** 0.5
**Shipped today:** Updated page title and SEO metadata in `src/app/layout.tsx`, verified unit tests (`npm test`) and production build (`npm run build`), and prepared for Vercel live deployment.
**Learned:** Next.js `Metadata` API handles tab titles and descriptions cleanly from the root layout, and running `npm run build` locally catches issues before deployment.
**Stuck on:** Nothing blocking.
**Next:** Deploy live to Vercel and test the public URL.
**Live URL:** https://meterline-optimizer-beryl.vercel.app/