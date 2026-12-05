# Phase 2 foundation handoff

**Approval gate** — Phase 1 provides the route contracts, UI states, fixture data and design evidence below. The owner decides when Phase 2 may start. Keep the ten-phase sequence in blueprint §22.

## Translation into the planned stack

| Static source | Foundation responsibility | Later owning phase |
| --- | --- | --- |
| design-tokens.json, tokens.css, style.css | Map semantic colors, typography, spacing, radius, width, motion and focus to a Tailwind theme. Keep a common light root. Compare the built layout against the design evidence. | Phase 2 theme, Phase 3 pages |
| index.html, ui.js, registry.js | Create shared header, footer, breadcrumbs, named navigation, main landmark, error/loading/not-found boundaries and typed route metadata. Preserve browser history and focus on navigation. | 2–3 |
| catalog.js, store.js | Introduce typed Product, Category, CartLine, OrderSnapshot, Profile and Address fixtures. Keep prices in integer minor units in the eventual domain model. | 3 presentation, 4 persistence and server totals |
| privacy.js | Model Permission, ResourceUse, Transfer and Retention as separate fields. Consent belongs to an action and purpose. Keep the UI statically previewable. | 6 inspectors, 7 experiments, 8 evidence |
| learning.js, education.js | Type scenario, control, run, evidence and retest records. Retain authored examples separately from verified controls and future observed runs. | 6–8 |
| admin.js | Reuse form, record, chart and event components in a restricted shell. Typed audit edits include actor, subject, action, status and source. | 4 operations, 5 security, 9 analytics |

## Route groups and data boundaries

- Store layout owns catalogue, product detail, cart, checkout, about and draft policies. The auth layout uses a narrow form column. Customer routes use the account sidebar and a compact disclosure.
- Educational routes share breadcrumbs and reading widths. Use `[slug]`, `[runId]` and `[scenarioSlug]` segments for routes expanded in the inventory. Public published sample cases can be replayed. Private run evidence must use the authenticated run owner.
- Admin needs a separate trusted role check at the layout **and** at every server operation. A sidebar link provides orientation only. Minimize returned fields and restrict privileged role changes.
- Published products/categories are public reads. Profiles, carts, addresses, photographs and orders are owner-scoped. Future order snapshots must preserve the authoritative price and delivery details at creation. Server calculation and database policy tests belong to later phases.
- Treat browser-observed permission, resource cleanup, approved submission, verified server receipt and actual deletion as separate events. A future receipt needs a server timestamp, sanitized correlation identifier and an observed outcome. Keep media, tokens and raw personal fields out of event tables.

## Foundation tasks in priority order

1. After approval, confirm the blueprint, route inventory, component contracts and repository/branch approach. Select compatible Next.js, TypeScript and Tailwind versions at implementation time. Verify ₹0 eligibility before using an external service.
2. Set up the typed application and theme. Add the common layouts, route groups, global error/loading/not-found conventions and accessible primitive contracts. Keep storefront and admin import boundaries clear.
3. Establish documented environment configuration, server-only secret handling, typed database client/server utilities and a safe connectivity check for the approved Supabase project. Obtain provider setup authorization and inputs at that time.
4. Add local build, lint and type checks. Use prototype screenshots, route coverage and keyboard journeys as baseline fixtures for Phase 3. Document how the foundation runs locally.
5. Check Phase 2 acceptance separately. Full frontend translation, commerce features, effective permissions, verified security controls, attack/impact features, dashboards and deployment retain their assigned later phases.

## Inputs and open decisions

The owner can approve the layout with fictional assets in place. Before replacing them, supply approved creator identity, biography, portfolio, skills, contact/social URLs, portrait and rights. Review catalogue names/finishes, provisional INR tax/delivery examples, retention periods, optional cookie categories, policy contact, and optional feature scope. Before service setup, select the provider project and authorized free-tier configuration. The [asset ledger](content-and-assets.md) identifies replacement locations.

## Review baseline and limitations

The [component map](components.md), [state matrix](interaction-and-state-specs.md), [route inventory](route-inventory.csv) and [access model](navigation-and-access.md) travel together. Preserve keyboard focus return, route announcements, labelled errors, responsive table labels, synthetic provenance and reduced motion. Re-run [the verification suite](verification-report.md) after translating components.

All mutable fixtures live in one page session. Reload resets the bag, order, preferences, photo, audit and receipt examples. The cart starts with one product so checkout can be reviewed directly. The prototype uses no runtime packages or external services. Authentication, authorization, media access, network submission, real receipts, security tests, actual prices and telemetry require future implementation and verification.
