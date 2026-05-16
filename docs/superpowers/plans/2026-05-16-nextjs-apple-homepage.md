# Next.js Apple Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current static HTML/CSS homepage with a TypeScript + Next.js App Router site, redesigned in an Apple-inspired executive profile style and ready for GitHub Pages.

**Architecture:** The site is a single static App Router page with typed content data, reusable section components, global CSS variables, and local assets under `public/`. Next.js exports static files for GitHub Pages, and GitHub Actions builds and deploys the site.

**Tech Stack:** Next.js 16.2.6, React 19.2.6, TypeScript 6.0.3, plain CSS, GitHub Actions, GitHub Pages.

---

## File Structure

- Create `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `next-env.d.ts`, `.gitignore`.
- Create `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`.
- Create `src/components/*.tsx` for focused page sections.
- Create `src/data/profile.ts` for all replaceable profile content.
- Move visual assets into `public/hero-ai-human-centered.png` and `public/favicon.svg`.
- Replace `AGENTS.md` with simplified Chinese project instructions.
- Add `.github/workflows/pages.yml` for GitHub Pages deployment.

## Tasks

### Task 1: Scaffold Next.js Static Export

**Files:** `package.json`, `next.config.ts`, `tsconfig.json`, `.gitignore`, `next-env.d.ts`

- [ ] Create package metadata and scripts for `dev`, `build`, `start`, `lint`, and `typecheck`.
- [ ] Configure `next.config.ts` with `output: "export"`, `images.unoptimized: true`, and trailing slashes for GitHub Pages compatibility.
- [ ] Add strict TypeScript configuration for App Router.
- [ ] Run `npm install` to generate `package-lock.json`.

### Task 2: Create Typed Content Model

**Files:** `src/data/profile.ts`

- [ ] Define typed content arrays for hero facts, capabilities, impacts, AI perspective points, keywords, and contacts.
- [ ] Keep all private data as bracketed placeholders.
- [ ] Use Chinese as primary copy and short English labels as support.

### Task 3: Build Page Components

**Files:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/*.tsx`

- [ ] Implement `Header`, `Hero`, `CapabilitySystem`, `SelectedImpact`, `AIPerspective`, `Contact`, and `Footer`.
- [ ] Compose the single-page experience in `src/app/page.tsx`.
- [ ] Use semantic sections, accessible navigation, and no client-side JavaScript unless required.

### Task 4: Implement Apple-Inspired Styling

**Files:** `src/app/globals.css`

- [ ] Define bright Apple-like color tokens, typography, spacing, cards, and responsive grids.
- [ ] Add restrained motion through CSS transitions and scroll-friendly layout only.
- [ ] Ensure mobile title wrapping and no horizontal overflow around 390px width.

### Task 5: Add GitHub Pages Deployment

**Files:** `.github/workflows/pages.yml`

- [ ] Add a GitHub Actions workflow triggered on pushes to `main`.
- [ ] Install dependencies with `npm ci`, build with `npm run build`, and upload the static `out/` artifact.
- [ ] Deploy through the official GitHub Pages actions.

### Task 6: Update Project Documentation

**Files:** `AGENTS.md`

- [ ] Rewrite `AGENTS.md` in simplified Chinese.
- [ ] Document project purpose, structure, local commands, style rules, content rules, deployment path, and verification checklist.

### Task 7: Verify Locally

**Commands:**

- [ ] Run `npm run typecheck`.
- [ ] Run `npm run build`.
- [ ] Serve `out/` locally and verify the generated static site loads.
- [ ] Screenshot desktop around `1440x1100` and mobile around `390x1000`.
- [ ] Confirm assets, internal anchors, and responsive layout work.

### Task 8: Publish to GitHub

**Repository:** `arwen-homepage`

- [ ] Create the GitHub repository.
- [ ] Commit the Next.js implementation.
- [ ] Push `main`.
- [ ] Enable or confirm GitHub Pages deployment through the workflow.
