# Meterline Optimizer

**Meterline Optimizer** is a deterministic LLM API cost calculator and comparison dashboard built with Next.js, TypeScript, Tailwind CSS, and Recharts. Compare input/output token pricing across major AI models and estimate monthly savings.

## Live Demo
- **Deployed App:** https://meterline-optimizer-beryl.vercel.app/
- **Source Code:** https://github.com/mdwaqas053/meterline-optimizer

## Features
- **Deterministic Cost Engine (`src/lib/cost-engine.ts`):** Accurately calculates input, output, and total API costs.
- **Model Catalog (`src/lib/models.ts`):** Side-by-side comparison across major AI models.
- **Interactive Dashboard:** Visualize monthly cost differences and potential savings using Recharts.
- **Unit Testing & CI/CD:** Automated tests with Vitest (`src/__tests__/`) and GitHub Actions (`ci.yml`).

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Validation:** Zod
- **Testing:** Vitest
- **Deployment:** Vercel

## Getting Started

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

2. Run unit tests:
   ```bash
   npm test
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.