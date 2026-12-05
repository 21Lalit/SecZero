# SecZero | Phase 01 — Project Planning, Sitemap & UI/UX Design

Execution specification for Codex  
Project: SecZero — Shop. Secure. Explore.  
Scope: Phase 1 of 10 only  
Design: Original, Apple-inspired premium light theme  
Cost target: ₹0 in additional services and software  
Required input: SecZero_Complete_Project_Blueprint.md  
Output: A complete, documented, responsive design specification and navigable local design prototype, ready for Phase 2.

## 1. Assignment and operating contract

You are the lead product designer, UI/UX engineer, information architect and accessibility reviewer for SecZero. Work directly in the selected project workspace. Read the complete master blueprint before creating or changing any files. Do not merely respond with recommendations: produce the design artifacts, inspect the prototype and verify the deliverables.

The master blueprint defines a realistic electronics store, creator portfolio, Security Center, Privacy & Exposure Lab, Attack Lab, Impact Explorer, and administration dashboards. The user's subsequent decision supersedes the blueprint's optional darker treatment: the entire initial release is light-themed, including the lab and admin interfaces. Apple is a visual inspiration, not a brand to copy. Preserve the original ten phases. Previously proposed additional enhancements are deferred, not approved for Phase 1.

Resolve precedence as follows: explicit owner instructions (including this approved light-theme direction), master blueprint, this phase's design defaults, then your own documented reversible design decisions. Do not silently rewrite the master blueprint. Record conflicts or missing inputs. Where an owner detail or licensed asset is absent, use an explicitly labelled, replaceable placeholder. Ask only when a genuinely blocking decision cannot be made safely. Do not invent personal credentials, product endorsements, test results or security guarantees.

Inspect existing files, repository status, and project instructions first. Preserve existing work; do not reset the workspace, overwrite user files, delete unrelated files, push, publish, or deploy without explicit authorization. Keep work local. If the repository is empty, create only Phase 1 artifacts and prototype files. Do not set up Next.js, Supabase, hosting, actual authentication, database migrations, permission capture or exploit tooling in this phase. Those belong to later phases. No paid dependencies, external accounts, subscriptions, or keys. Avoid external services in the prototype. If tooling is missing, create the best verifiable alternative and record the limitation.

## 2. Goals and measurable outcomes

G01 — Establish a distinctive SecZero brand and tokenized visual language suitable for a premium electronics storefront.

G02 — Map every required route and page in the master blueprint to a page design, shared template, access class, relevant states, and implementation phase. Identify optional screens explicitly; do not treat an optional feature as approved production scope.

G03 — Produce high-fidelity, locally navigable design previews for every required page family. Use route-specific content and states, not identical placeholder screens. Repeated routes may use a shared template provided each required variant is represented in the route inventory and preview.

G04 — Design all primary customer, educational, privacy, scenario and administrator journeys end-to-end. Ensure every primary call to action leads to the appropriate designed next state or is visibly identified as future functionality.

G05 — Demonstrate consistent responsive layouts and keyboard-accessible interactions at mobile, tablet, desktop and wide-screen sizes.

G06 — Model contextual consent, capture state, transmission, retention, simulation labeling, authorization boundaries and security event provenance in the UI, without performing real device access or attacks.

G07 — Produce an implementation-ready component inventory, asset inventory, content plan and Phase 2 handoff with traceability to the blueprint.

G08 — Verify the actual artifacts. Do not claim that a design, page, test or interaction is complete without inspectable evidence. Stop after Phase 1 verification; no automatic transition into Phase 2.

## 3. Required output layout

Use these locations unless an existing repository convention makes another location clearly preferable. If changed, update the manifest and report the actual paths. Do not create competing project roots.

```text
SecZero/
  SecZero_Complete_Project_Blueprint.md        # supplied; preserve unchanged
  SecZero_Phase_01_Codex_Instructions.md      # this specification
  docs/phase-01/
    README.md                              # artifact index, how to review
    scope-and-decisions.md                  # constraints and unresolved inputs
    brand-and-visual-direction.md
    design-tokens.json
    design-system.md
    sitemap.md
    route-inventory.csv                     # one record per route or required variant
    navigation-and-access.md
    page-specifications.md
    user-journeys.md
    interaction-and-state-specs.md
    components.md
    content-and-assets.md
    responsive-accessibility.md
    requirement-traceability.csv
    acceptance-checklist.md
    verification-report.md
    phase-02-handoff.md
    evidence/                              # actual screenshots and check outputs
  design/phase-01/
    index.html                             # design gallery and prototype entry
    ...                                    # local HTML/CSS/JS, assets, fixtures
```

Use Markdown for documentation, CSV for inventories/traceability, JSON for tokens, and Mermaid or readable text flow diagrams. For the optional tooling choice specified here, implement a dependency-light static HTML/CSS/JS prototype (not a production frontend) so the design is reviewable before Phase 2. A local preview server is acceptable. If an existing project already has a suitable isolated design tool or prototype, reuse it without prematurely building the production frontend. All preview pages must be discoverable through the gallery or navigation. Document the launch command, any dependency and known limitations. Use local relative assets; no network connection needed to view the prototype.

## 4. Brand identity and visual direction

SecZero's product impression: a refined technology retailer that rewards curiosity about web security. It must look like a credible storefront first, not a generic hacking template or dashboard. The logo should be an original, simple SecZero wordmark and optional abstract geometric mark, legible at small sizes, supplied as local SVG. Do not use Apple's logo, product marketing copy, copyrighted imagery or proprietary fonts without rights. Avoid claims of partnership or affiliation. Use original or legitimately licensed asset placeholders, with an asset ledger and rights status.

Use a premium editorial composition: large headlines, spacious product photography, clear visual hierarchy, restrained typography, sparse decoration, layered off-white surfaces, substantial but disciplined white space, quiet motion. Create deliberate light-section transitions and a consistent sticky/translucent header. Keep footer light. No neon, terminal-themed storefront, black lab backgrounds, excessive gradients, heavy shadows, distracting animation, or generic SaaS card grids everywhere. Security pages should feel professional and technical while remaining part of the same light-theme product.

### 4.1 Token defaults

These are proposed implementation-ready starting values, subject to accessibility checking and documented refinements. Record tokens as semantic aliases, not scattered hardcoded values.

| Semantic token | Default |
|---|---|
| page/background | #FFFFFF |
| surface/subtle | #F5F5F7 |
| surface/raised | #FFFFFF |
| text/primary | #1D1D1F |
| text/secondary | #6E6E73 |
| border/subtle | #D2D2D7 |
| accent/primary | #0071E3 |
| state/protected | #248A3D |
| state/warning | #B25000 |
| state/error | #D70015 |

Define accessible foreground/background pairings, focus ring, hover/active/disabled states, input error, informational labels and subtle status surfaces. Adjust text colors where necessary to pass contrast; red alone never signifies an incident. Define typography family using system-native sans-serif and optional properly licensed Inter, with fallback. Suggested desktop hero 64–80 px, desktop section titles 40–56 px, body 16–18 px, caption 12–14 px (maintain readable contrast). Use fluid clamp() sizes or equivalent. Suggested mobile hero 36–48 px, section titles 28–36 px. Establish weights, line heights, letter spacing and text measure. Use tabular numbers for prices and metrics.

Define spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px), page gutters, max widths, grid gaps and section rhythm. Suggested content width 1200–1440 px, reading width 65–75 characters, 12-column desktop, 8-column tablet and 4-column mobile grids. Card radius 20–28 px for product/editorial cards, smaller radius for fields and tables; pill actions for major calls to action, appropriately sized compact controls for utility actions. Define subtle elevation, z-index and motion tokens. Use transitions around 200–400 ms selectively; no scroll hijacking, flashing or autoplaying disruptive media; honor reduced motion.

### 4.2 Components and consistent page shells

Create reusable design patterns and prototype examples for: original wordmark, global header, responsive navigation/menu, search affordance, cart count, account menu, breadcrumbs, footer, product hero, category rail, product grid/card, product gallery, price/stock display, filters/sort/pagination, forms and field messages, buttons/links/icon buttons, dialogs/drawers/tabs/accordions, toast, confirmation dialogs, skeleton/loading, empty and error states, tables and mobile alternatives, status/severity labels, consent banner and preferences, permission explainer, active resource indicator and stop action, data lifecycle row/timeline, scenario card, source-labelled event row, evidence table/redaction, impact summary, remediation/retest panel, metric card/chart, sidebar, dashboard filters. Document component name, variants, props or data fields at a conceptual level, responsive behavior, accessibility requirements and consumer pages. No real API integration.

Define distinct but harmonious shells: store, auth, account, education/lab, and admin. Global nav must not crowd the header; group related destinations in an accessible menu on compact widths. Keep search/cart/account easy to reach. Admin routes are not part of the ordinary customer nav. Prototype admin pages are accessible only through explicitly labelled design gallery links or synthetic role preview, not a claim of production authentication.

## 5. Information architecture and route coverage

Create a sitemap and canonical route inventory. Include route, page title, parent, access class (public, customer-owner, admin, run-owner where applicable), navigation entry, page template, required/optional, required states, main actions/destinations, future backend dependency, preview file/anchor, and blueprint section. Reconcile with every public/customer/security/privacy/attack/impact/admin page in blueprint §5, not just the examples below. Route names below include recommended design-only additions to cover pages explicitly named in the blueprint but not assigned a path. Document final canonical paths; avoid duplicate aliases unless justified.

### 5.1 Storefront and general

| Route / pattern | Design requirement |
|---|---|
| / | premium storefront hero; featured products; Audio, Wearables, Computing, Mobile & Accessories; new/recommended products; concise Security Center and privacy lab callouts; creator introduction; footer |
| /shop | product collection, search, category/filter/sort, pagination, responsive grid, results/empty states |
| /shop/category/[slug] | each of the four category variants; category hero, relevant catalogue |
| /products/[slug] | product imagery/gallery, specifications, name/description, price, stock, quantity, cart CTA, related products, security explanation; reviews only as approved optional design |
| /cart | line items, quantity/remove, subtotal/mock delivery/tax, continue and checkout, empty cart |
| /checkout | address selection or creation, order review, server-calculated-total design, mock payment only; validation/failure/loading |
| /checkout/confirmation | mock order reference, explicit no-real-payment wording, next steps |
| /about | creator introduction, skills, selected projects, contact/social fields if supplied, SecZero mission; no invented qualifications |
| /privacy, /cookies (or documented equivalent) | accessible privacy explanation, preferences and retention information; draft policy language, not a legal compliance claim |
| /404 and error states | helpful navigation recovery and generic error messages without internal details |

Create a small coherent catalogue of fictional electronics using local placeholders/original illustrations. Use INR as a provisional presentation default, consistent number formatting and tax/delivery labels; note that prices and inventory are illustrative. Do not fetch random product images, impersonate brands or imply real commerce.

### 5.2 Authentication and customer account

Design /auth/sign-in, /auth/sign-up, sign-out confirmation/state, /account, /account/profile, /account/addresses, /account/orders, /account/orders/[id], /account/privacy. Represent photo management as a profile subview or dedicated route with Take Photo, Upload Photo, Skip, preview, confirm upload, replace/delete, success/failure. Account recovery/verification may be documented as provider-dependent future screens, not implemented auth. Optional learning progress must be listed as optional, not a required functional feature. Include field errors, invalid credentials without enumeration, loading, expired session, authorization denied, no orders, profile incomplete, address empty and deletion confirmation states. Use synthetic customer identity and mock orders. Never solicit real passwords or personal data in the prototype; inputs must not transmit, persist or log secrets.

### 5.3 Security Center

Design /security-center, /security-center/tour, /security-center/controls/[slug], with distinct control content variants for authentication/session, access control, injection prevention, XSS/browser security, cookies, API security, uploads, checkout/business logic, logging/monitoring and reference overview. Each control template includes the protected feature, data/action, risk, control, plain-language explanation, implementation layer, safe verification, relevant scenario, remediation and further reading. Label intended future implementation versus verified controls; nothing has been implemented or tested merely because it has a design. Design an accessible, dismissible, replayable guided tour with Back/Next/Skip. Include links from relevant store/account features to explanations.

### 5.4 Privacy & Exposure Lab

Design /privacy-lab, /privacy-lab/camera, /privacy-lab/microphone, /privacy-lab/location, /privacy-lab/notifications, /privacy-lab/clipboard, /privacy-lab/screen-sharing, /privacy-lab/cookies, /privacy-lab/permissions, /privacy-lab/server-exposure, plus the blueprint's digital footprint timeline and privacy remediation checklist as documented routes or subviews. Every experiment needs purpose, explicit Continue action, alternatives, sample consent/request states, observable usage status, Stop/Cancel, data transfer status, retention and deletion states. Permission status must include not requested, granted, denied, unsupported, unknown. Separate permission status from active resource usage and data receipt. Cookie Inspector displays safe metadata only with token values redacted and unavailable attributes marked unknown; cookie preferences include Accept All, Reject Optional, Customize, necessary versus optional categories and a persistent settings entry point. Clipboard copy and read are separate actions. Notifications cannot be read arbitrarily; browser-controlled selection/revocation must be accurately described. Design manual alternatives for all appropriate flows.

For the camera journey, include the blueprint's visibly labelled approximately two-minute educational reveal, permission persistence explanation, active camera stop/continue choice, separate confirmation to submit a test snapshot, server-receipt placeholder, retention and Delete Now. Design a timeline that differentiates client-observed, user-confirmed, server-confirmed and simulated data. In Phase 1 only use synthetic visuals and explicit state-preview controls; do not call camera, microphone, geolocation, notifications, clipboard read or screen capture APIs. Do not upload any file or media or imply real capture. Make it clear that the prototype's event timestamps and receipts are fictional, not actual server observations. No fake hidden surveillance.

Map contextual service entry points: QR product scan/profile photo → camera; voice product search → microphone; nearby service/delivery estimate → location; opt-in order notifications → notifications; explicit copy/paste action → clipboard; optional support/diagnostic demonstration → screen sharing. Design appropriate alternative paths; never present a permission prompt on initial page load or registration.

### 5.5 Attack Lab and Impact Explorer

Design /attack-lab, /attack-lab/[category], /attack-lab/scenarios/[slug], /lab/results/[runId], /lab/impact/[scenarioSlug], /lab/remediation/[scenarioSlug] and impact overview, incident report and retest result views as routes or documented subviews. Category variants must cover the seven groups in blueprint §11.2: injection/input handling; authorization/API; authentication/session; browser/client/privacy; server/configuration; e-commerce/business logic; availability/monitoring. Represent the initial candidate scenarios in blueprint §11.3 with specific card metadata and scenario-specific content outlines; use all 15 candidate entries for the design inventory unless an explicit decision changes the first release set. No exploit execution or payload implementation in Phase 1.

Candidate scenario designs: IDOR/BOLA, SQL injection, stored XSS, reflected XSS, CSRF, brute-force/rate limiting, session/cookie configuration, broken function-level authorization, unsafe file upload, price/checkout manipulation, coupon reuse, debug exposure, API authorization/rate-limit weakness, permission/data exposure, logging/alerting failure. Include scenario ID, difficulty, protected feature, weakness, preconditions, affected CIA properties, safe mode, expected result, detection, remediation, secure reference and retest. Create high-fidelity representative result/impact screens for at least IDOR, price manipulation and permission exposure; all other candidates must have scenario-specific design content via the shared template. Use fictional identities and records; clearly label SIMULATED SECURITY INCIDENT on every relevant result/impact page. Do not make security controls switchable in the live store. Differentiate public synthetic simulation from future local-only vulnerable exercises. No external attack targets or actual vulnerable service.

Impact pages: run ID, what happened, simulated effect, affected data/function, observed evidence versus hypothetical impact, CIA, root cause, missing control, fix, retest, return to feature. Include a server exposure inspector design for sanitized metadata, redacted cookies and request fields, synthetic authorization outcomes, data receipt/expiry/deletion states. No real tokens, secrets, private records, raw personal media or fake server-confirmed logs.

### 5.6 Administration

Design /admin, /admin/products, /admin/categories, /admin/inventory, /admin/orders, /admin/users (restricted role management), /admin/security-events, /admin/analytics, /admin/privacy-analytics, /admin/remediation, /admin/scenarios, /admin/audit-log. Align naming with the blueprint; group analytics subviews if justified. Include product CRUD forms (design only), category/inventory status, mock orders, admin-only user/role controls, event detail/filter/search, attack simulation analytics, aggregate privacy metrics, remediation tracker, scenario content management, audit log and optional learning dashboard. Show no real customer information; sample metrics must say illustrative or synthetic. Define metric meaning and intended future source rather than treating demo numbers as measurements. Include loading/empty/failure, permission denied, destructive-action confirmation and admin audit UX. Do not implement a SOC or other deferred enhancements.

## 6. Interaction design and user journeys

Document flow diagrams with entry point, actors, steps, branches, error recovery, consent, access constraints, end state and future phase dependencies. Link each to prototype screens. Include at minimum the blueprint's five main journeys:

- A — first-time visitor: home → browse → Security Center → guided tour → safe scenario → impact → remediation → retest.
- B — customer registration: sign-up → profile suggestion → take photo/upload/skip → review → explicit upload confirmation → replace/delete, including denial and cancel.
- C — camera privacy: contextual entry → permission explanation → illustrative grant/deny → visible preview and Stop → educational reveal → optional test receipt → deletion → browser settings guidance.
- D — IDOR: demo order → synthetic scenario → simulated unauthorized result → impact → ownership-control explanation → protected retest preview → original feature.
- E — admin: illustrative admin entry → dashboard → event filtering → detail → remediation → retest status.

Also document store purchase flow (search/filter → product → cart → checkout → mock confirmation → order history), cookie consent/preferences, voice-search denial → text alternative, location manual fallback, and mobile navigation. Add clipboard, notification, screen-sharing branches as part of experiment templates. The prototype should let reviewers navigate these journeys using synthetic local state or explicit state controls, not merely view static isolated screenshots. Clearly distinguish a clickable design preview from a working backend. No misleading success button: label any state simulation or future action accordingly.

Create a state matrix for every form and major component: default, loading, populated, empty, success, validation error, generic failure, denied/unsupported where relevant, disabled, cancel and destructive confirmation. Explain keyboard interaction, focus return, notifications and reduced-motion alternatives. Include authorization boundary notes: frontend visibility is not server authorization; future customer ownership and admin enforcement remain required, never marked passed now.

## 7. Responsive and accessibility requirements

Design and test at representative viewport widths 360, 390, 768, 1024, 1440 and 1920 CSS px. Include a narrow 320 px reflow check where feasible. Desktop hero can use a broad composition; mobile rearranges content rather than hiding required features. Grid: typically 1–2 product columns on mobile, 2–3 tablet, 3–4 desktop depending on width. Collapse complex filters into accessible drawers, tables into readable card/list views or labelled scroll regions, dashboards into ordered sections. Avoid fixed heights that clip text and horizontal viewport overflow. Maintain sticky nav without obscuring anchors or keyboard focus. Touch targets should generally be at least 44×44 CSS px. Do not rely on hover alone.

Aim at WCAG 2.2 AA design-level criteria (not a conformance certification). Check text and control contrast; semantic landmark regions, heading hierarchy, meaningful alt text, label association, visible focus, keyboard menus/dialogs, skip link, Escape, appropriate focus management and error messages. Use state text/icons in addition to color. Provide reduced-motion styles and no autoplay that impairs use. Mark decorative imagery appropriately. Test 200% zoom/text scaling where available, and document any exceptions. Do not claim assistive-technology compatibility unless tested. Ensure native controls where possible.

## 8. Content, media and privacy guardrails

Create a content inventory and asset ledger with source, license/rights status, local location, alt text, usage and replacement plan. Prefer original SVG illustrations and fictional product mockups if licensed media is unavailable. No scraping Apple assets or cloning its marketing site. Avoid real customer data and real card details. Do not invent the owner's bio, certifications, experience, contact, photos or links; use visible placeholders pending owner input. Use clear concise microcopy, plain-language privacy explanations and consistently labelled simulations. No optional analytics, external trackers, cookies, network submissions or persistent personal data in the design prototype. Do not perform real permission requests. Do not expose genuine vulnerabilities or scan external targets. Prototype metrics, account and order data, responses, receipts and security events must be recognizably fictional. Actual security implementation, current framework compatibility and free-tier eligibility will be verified in later phases.

## 9. Execution sequence

Complete these work packages within Phase 1, verifying outputs incrementally:

1. Repository inspection and requirements extraction. Read the blueprint fully; list requirements, optional items and out-of-scope items; create decisions log and route matrix.
2. Brand exploration and token specification. Create an original identity, one coherent final direction, palette, type, spacing, grids and interaction styles. Document assumptions, not multiple unfinished themes.
3. Information architecture and navigation. Resolve hierarchy, roles, aliases, flows, state matrix and page specifications; ensure all blueprint page families are represented.
4. Component system and asset fixtures. Build shared local preview components and a style guide showing variants and states; document provenance and replaceable assets.
5. High-fidelity storefront and account preview. Build representative product/category variants, checkout and photo/consent interactions using mock state only.
6. Security Center and Privacy Lab preview. Build navigable guided tour, control variants, contextual permission journeys and consent/data lifecycle views using simulated states only.
7. Attack Lab and Impact Explorer preview. Create all scenario inventory entries, shared templates with differentiated scenario content, realistic labelled results, remediation/retest navigation and redacted evidence.
8. Admin and responsive completion. Build admin design screens, empty/error states, responsive navigation and dashboard patterns with illustrative values.
9. Quality verification and iteration. Serve or open the prototype locally, inspect actual pages, test key links/flows, keyboard and viewport behavior, compare with route inventory, fix defects, then capture evidence. Do not run unauthorized scans or create accounts. If browser tooling is unavailable, perform static checks and state exactly which visual tests remain blocked; do not fabricate screenshots.
10. Handoff. Write an evidence-based verification report, completed/blocked requirements, all file paths, remaining owner decisions and Phase 2 inputs. Stop at the Phase 1 boundary.

## 10. Definition of done and verification evidence

Create acceptance-checklist.md with each criterion ID, status (PASS/FAIL/BLOCKED/NOT APPLICABLE with reason), evidence path/command, and notes. Create requirement-traceability.csv linking each master blueprint Phase 1 deliverable and detailed design requirement to route/component/document and verification evidence. No requirement should be silently omitted. At minimum verify:

| ID | Required acceptance criterion | Evidence |
|---|---|---|
| A01 | Blueprint preserved and ten phases unchanged | diff or checksum/status; scope log |
| A02 | Apple-inspired original light brand consistently used across all shells | token file, style guide, actual screenshots |
| A03 | Every required page/variant represented, optional scope identified | route inventory + traceability, gallery link audit |
| A04 | Required primary flows navigate to intended states | journey checks, paths, screen evidence |
| A05 | Product, account, privacy, lab and admin components consistently reusable | component inventory + preview examples |
| A06 | Contextual permission flows only, no real API/capture/upload | source review and prototype interaction checks |
| A07 | Simulation/illustrative/real-vs-hypothetical boundaries clearly labelled | scenario/impact and privacy screen evidence |
| A08 | Mock checkout only; no personal/secret data collection | source and screen checks |
| A09 | Layouts responsive at specified sizes; no broken primary layouts | viewport screenshots, overflow checks |
| A10 | Keyboard, focus, contrast and reduced-motion design checks | test notes/outputs, limitations |
| A11 | Links/assets resolve locally or clearly marked future actions | link/asset audit; no misleading success |
| A12 | No paid dependencies, real credentials, external publication or production services | file and dependency review |
| A13 | Phase 2 handoff complete; future work not implemented | handoff file, changed-file summary |

Capture actual mobile and desktop screenshots for at least home, product detail, checkout, account/photo flow, Security Center, camera lab, scenario/impact and admin; include tablet evidence and key error/permission states. Name screenshots meaningfully, e.g. home-390.png, camera-denied-1440.png. Add actual command outputs or concise reproducible check notes. Do not fabricate screenshots, test results, or exact performance metrics. If a check cannot be run, say why and what is needed to run it. A design preview is not proof of secure production controls.

## 11. Final Codex response and stop rule

Return a concise final report containing: phase status (complete or incomplete/blocked); links or paths to the prototype entry and docs; what was designed; route/variant coverage counts derived from inventory; verified acceptance counts; actual commands and results; screenshot locations; assumptions and unresolved items; any skipped/blocked checks; changed files; preview instructions; Phase 2 readiness and required inputs. Do not conflate design-only completion with deployed or secure production functionality.

Do not mark Phase 1 complete if mandatory deliverables are missing or mandatory acceptance checks are failing/blocked. Iterate locally on fixable issues. When no defensible path remains within scope, stop with the blocker and evidence instead of claiming success or spending indefinitely. Do not start Phase 2, do not deploy, and do not add the previously suggested later-stage enhancements. Await owner approval after reporting Phase 1.

## 12. Phase 2 handoff contents

Include stable tokens and component-to-route map, recommended translation to the planned Next.js/TypeScript/Tailwind architecture (documentation only), route groups/layout requirements, placeholder/asset replacement list, conceptual data and access dependencies, required states and accessibility expectations, design decisions and unresolved questions, known prototype limitations, and a prioritized list of Phase 2 foundation tasks consistent with the original blueprint. Do not install or configure production stack packages now. Later phases must preserve the design direction and explicitly revisit security controls when implementing the real application.

## 13. Goal for Codex (optional persistent Goal mode)

If the current Codex build supports /goal, the owner can set the following compact completion contract after providing the two specification files. Otherwise use it as an ordinary execution instruction.

/goal Complete SecZero Phase 1 only according to SecZero_Complete_Project_Blueprint.md and SecZero_Phase_01_Codex_Instructions.md, using an original Apple-inspired premium light theme across every module. Deliver a locally navigable responsive design prototype, complete route and state inventory, design tokens, component specifications, user journeys, traceability, actual visual/accessibility/navigation verification evidence and Phase 2 handoff. Verify all mandatory A01–A13 acceptance criteria against the generated artifacts; fix defects and recheck. Preserve existing work, keep all demo data synthetic, request no real device permissions, use no paid services, and do not implement Phase 2 or publish anything. If a mandatory check is blocked, report the actual evidence, limitation and required input rather than marking complete. Stop at the Phase 1 boundary.
