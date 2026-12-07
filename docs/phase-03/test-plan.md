# Verification plan

Use Node 24.19.0 with the retained npm lock and a clean browser context. Run `npm run verify` from the repository root. Playwright starts and stops its own production loopback server on port 4173. Project setup and Chrome executable selection are documented in the root README. No service credentials are needed for the browser tests.

| ID | Procedure and observable result |
| --- | --- |
| Baseline | Run inherited verify with screenshots redirected to evidence/inherited. All five original checks must still pass after frontend changes. |
| P01 | Visit every inherited public URL, inspect each private URL's raw 307, render its independent synthetic preview, collect all anchor targets, verify bad product/category/control/run/account/admin IDs return 404. |
| P02 | Navigate category, search insensitive to case/whitespace, reset empty results, sort, preserve page on refresh, inspect gallery, test sold-out and upper bound, add/increment/decrement/remove, validate fictional checkout and check exact total/receipt expiry. |
| P03 | Inspect sign-in validation, visibility and service-unavailable path, photo consent/denial/review/deletion/skip, cookie choices and absence of stored credentials/session. |
| P04 | Follow product to planned control, tour Back/Next/Skip, case result, hypothetical impact, remediation, unexecuted retest and original feature. |
| P05 | Visit all six permission types and move through denial, unsupported, grant, active, optional separate receipt, stopped, retained and deletion states. Reset each lesson. |
| P06 | Change admin filter, sort, page and detail. Escape restores focus. A deliberately nonmatching query produces the empty view. |
| P07 | Search from the compact header, use browser Back, inspect an empty bag with malformed localStorage and test menu dismissal. |
| P08 | Reflow sixteen representative surfaces at six widths, capture desktop/mobile plus tablet evidence, inspect images, run targeted axe and enlarged-text checks. |

The Phase 3 test fixture intercepts unexpected origins and non-GET requests, traps device/clipboard/notification attempts and records client exceptions or unexpected console failures. The test-only browser context is discarded. Real sessions, Supabase and operational security are separate acceptance concerns.
