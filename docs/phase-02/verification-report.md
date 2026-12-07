# Phase 2 verification · 6 December 2026

**PARTIALLY COMPLETE.** The local application passed the quality gate. One mandatory criterion remains blocked. A06 requires a real SELECT of the development fixture with a publishable key. Package installation, SSR setup and validation of the missing-config path have independent evidence. [Acceptance checklist](acceptance-checklist.md)

## Environment and execution

Windows 11 build 26200, PowerShell 5.1, Node 24.19.0, npm 10.2.4, Chrome 158.0.8127.37 and Playwright 1.65.2. The production test used an installed Chrome selected through `SECZERO_BROWSER_PATH`. The test runner owned the loopback production server on port 4173. The development entry returned HTTP 200 on port 3000. [Exact versions](toolchain.md) · [Launch commands](../../README.md)

| Command | Exit | Actual outcome |
| --- | --- | --- |
| `npm ci --registry=https://registry.npmjs.org --no-fund` | 0 | Installed the final integrity-checked lockfile. [Install record](evidence/install.txt) |
| `npm run verify` | 0 | Repository check, strict typecheck, lint, format, production build and all five Playwright tests passed. Browser suite finished in 21.1 seconds with retries disabled. [Command output](evidence/verify.log.txt) |
| `npm run check:repo` | 0 | Reviewed history, index, nonignored work, original hashes and compiled client JS. [Final review](evidence/repository.txt) |
| `npm run check:supabase` | 1 | Mode unselected. URL and publishable key absent or invalid. Checker stopped before request dispatch. [Recheck](evidence/supabase-recheck.txt) |

The development stack had no reachable Docker engine and no Supabase CLI on PATH. Environment validation stopped the database check, so endpoint reachability, fixture contents and anonymous access are unverified. The SQL proposal was reviewed locally. Write-denial testing and remote changes require separate authorization. The owner can supply a disposable development target and set the three documented fields in the ignored local environment file. [Database setup and fixture](environment-and-supabase.md)

## Observed checks

| ID | Status | Command | Observation | Evidence |
| --- | --- | --- | --- | --- |
| T01 | PASS | npm ci | 183 packages installed, 190 audited, zero advisories reported at install. | [install.txt](evidence/install.txt) |
| T02 | PASS | npm run test:e2e | Home returned 200 with SecZero title, original hero and primary navigation. | [home-1440.png](evidence/home-1440.png) |
| T03 | PASS | npm run build and npm run test:e2e | Next compiled production pages and the managed loopback server served home. | [verify.log.txt](evidence/verify.log.txt) |
| T04 | PASS | npm run typecheck, lint and format:check | Generated routes, strict compilation, ESLint with a zero-warning limit and Prettier. | [verify.log.txt](evidence/verify.log.txt) |
| T05 | PASS | npm run test:e2e | Ten routes returned 200 with one h1 each. The primary link opened the educational shell. | [security-center-1440.png](evidence/security-center-1440.png) |
| T06 | PASS | npm run test:e2e | Three routes at five widths. Mobile skip-link focus, modal menu, Escape focus return and menu link navigation. | [home-390.png](evidence/home-390.png) |
| T07 | PASS | npm run test:e2e | Component examples, reduced motion and light mode under a dark OS preference. Axe reported zero matching violations on three screens. | [style-guide-1440.png](evidence/style-guide-1440.png) |
| T08 | PASS | npm run test:e2e | Changed error, loading and unavailable states, reset the specimen, and confirmed a direct unknown path returned HTTP 404. | [not-found-1440.png](evidence/not-found-1440.png) |
| T09 | PASS | npm run check:supabase and isolated CLI test | Missing configuration exited 1 with field names only. The public interface built and rendered. | [supabase-recheck.txt](evidence/supabase-recheck.txt) |
| T10 | BLOCKED | npm run check:supabase | Exit 1, missing URL and publishable key, mode unselected. No request or real database read. | [supabase-recheck.txt](evidence/supabase-recheck.txt) |
| T11 | PASS | npm run test:e2e | Instrumented device APIs, browser faults, unexpected origins and non-GET traffic across the route smoke. Zero unexpected observations. | [verify.log.txt](evidence/verify.log.txt) |
| T12 | PASS | npm run check:repo | Reachable history, index, working files, selected remote URL and generated client patterns reviewed. | [repository.txt](evidence/repository.txt) |
| T13 | PASS | npm run check:repo plus route and SVG comparison | All 72 original hashes verified, ten representative routes mapped, five SVG assets matched their source. | [routes-and-assets.json](evidence/routes-and-assets.json) |

## Visual and keyboard evidence

| Route | Viewport | Observation |
| --- | --- | --- |
| / | [1440 × 960](evidence/home-1440.png) | Wordmark, horizontal navigation, product image alongside the headline, three contained product tiles. |
| / | [390 × 844](evidence/home-390.png) | Account, bag and menu stay reachable. The hero places its image below the text and actions. |
| / with menu open | [390 × 844](evidence/menu-keyboard-390.png) | Focus ring is visible on Close. Tab moves into the menu, Escape closes it and returns focus to the opener. [Recorded key sequence](evidence/keyboard.json) |
| /security-center | [1440 × 960](evidence/security-center-1440.png) | Current navigation, breadcrumb and labelled future lesson visible. |
| /style-guide | [1440 × 960](evidence/style-guide-1440.png) | Labelled fields and errors sit alongside action, disabled and loading specimens. |
| /unassigned-foundation-route | [1440 × 960](evidence/not-found-1440.png) | Production 404 includes an actionable return-home link. |

The initial production browser run detected document overflow at 320 px. Explicit shrinkable CSS Grid tracks on the section, product stage and compact layouts corrected it. The final run checked home, education and the component reference at 320, 390, 768, 1024 and 1440 CSS px. The inspected desktop and mobile captures show the resulting composition. The only final runner warning concerned conflicting terminal color preferences.

Accessibility checks covered visible keyboard focus, skip navigation, native dialog behavior, reduced motion, semantic roles, selected foreground/background pairs and axe's WCAG 2 A/AA and 2.1 AA rule tags on three routes. This review used Chromium. Cross-browser, screen-reader and real authenticated-session behavior remain unverified.

## Changed files and scope

Application routes, layout, styling and state boundaries live in `src/app/`. Shared components live in `src/components/`, typed links in `src/config/`, and environment, request and database boundaries in `src/lib/` and `src/proxy.ts`. The app uses local SVGs from `public/brand/` and `public/images/`. Root changes include the package manifest and lock, TypeScript/Next/ESLint/PostCSS/Playwright settings, editor and ignore files, environment example, Phase 2 specification and developer README. The Next CLI's generated AGENTS instructions are retained. Scripts live in `scripts/`, browser tests in `tests/e2e/` and the proposed fixture in `supabase/dev-fixtures/`. See the [Phase 2 artifact index](README.md) and [Phase 3 handoff](phase-03-handoff.md).

The inherited design documents, prototype and master inputs match all 72 recorded SHA-256 values. Full account, store and lab behavior, production authorization, schema and deployment belong to later phases. Phase 3 awaits closure of A06 and owner approval.
