# Foundation test plan

Run on loopback, with a fresh browser context and only synthetic UI data. Playwright starts a production server on port 4173, refuses to reuse an unrelated server and stops its own server at completion. The production build is a prerequisite for standalone E2E. `npm run verify` orders repository, type, lint, format, production build and browser checks. A06 uses its own explicit command.

| ID | Command / scope | Observable expectation |
| --- | --- | --- |
| T01 | npm ci | Install the exact root lock with integrity checking. |
| T02 | npm run test:e2e | Home title, approved hero, named navigation and original imagery. |
| T03 | npm run build; npm run test:e2e | Strict production compilation and loopback home HTTP 200. |
| T04 | npm run typecheck, lint, format:check | Generate route types, compile strictly and finish all checks with zero errors. |
| T05 | npm run test:e2e | Ten representative URLs respond 200 and the educational link reaches its intended heading. |
| T06 | npm run test:e2e | Keyboard skip, mobile menu, dialog Escape/return and reflow at 320, 390, 768, 1024, 1440. |
| T07 | npm run test:e2e | Light canvas despite dark system preference, reduced motion, disabled states, reference variants and axe WCAG checks. |
| T08 | npm run test:e2e | Direct unknown path returns 404; error, loading, unavailable and reset examples have distinct outcomes. |
| T09 | npm run check:supabase; isolated missing-config E2E assertion | Missing public settings yield sanitized nonzero result. Public app still renders. |
| T10 | npm run check:supabase | A pass requires an actual one-row anonymous read from the designated fixture. |
| T11 | npm run test:e2e | Instrument device permission APIs. Reject unexpected origins and writes. Capture browser exceptions and request failures on the public smoke path. |
| T12 | npm run check:repo | Check ignore rules, indexed content, nonignored working tree, client bundles and remote URL hygiene. |
| T13 | npm run check:repo; route projection and browser tests | Match all 72 inherited hashes; compare actual representative routes to the Phase 1 inventory. |

The tests exercise UI and build infrastructure. They do not test real login, production RLS, actual device authorization, all assistive technologies or provider availability. Refer to [observed results](verification-report.md) before assigning a gate.
