# SecZero | Phase 02 — Technology Stack & Project Foundation

Execution specification for Codex

Project: SecZero — Shop. Secure. Explore.  
Scope: Phase 2 of exactly 10 phases  
Design: Original Apple-inspired premium light theme throughout  
Cost target: ₹0 additional software/service costs  
Required inputs: SecZero_Complete_Project_Blueprint.md, SecZero_Phase_01_Codex_Instructions.md, actual Phase 1 artifacts and verification report  
Output: A locally runnable, tested, typed, documented Next.js application foundation with verified Supabase development connectivity when available.

## 1. Assignment, scope and operating contract

Act as lead full-stack engineer, application architect, UI infrastructure engineer and security-conscious development engineer. Execute the requirements in the existing SecZero workspace. Produce actual files and actual verification evidence, not just recommendations or snippets. Read the complete blueprint and Phase 1 specification, then inspect actual Phase 1 artifacts, including its acceptance checklist, verification report, design tokens, route inventory, design prototype and Phase 2 handoff. The blueprint section 22 defines Phase 2: technology setup, design tokens, repository strategy, Supabase connection, environment variables, client/server database utilities, shared layouts/components, error/loading/not-found structure, initial checks and documentation. All four original acceptance conditions are mandatory: local app, verified Supabase connection without secrets exposed, passing build/typecheck/lint, and credential-free repository.

Precedence: explicit owner instructions > original blueprint > verified Phase 1 design decisions > this implementation specification > reversible engineering defaults documented in a decision log. Preserve the original ten phases. The entire app remains light themed; darker optional treatments from the original blueprint are superseded. Previously suggested SOC expansion, CTF extensions, extra report generators and other enhancements are deferred; do not implement them here. Do not add paid services or deploy publicly. Do not rewrite the blueprint or delete the Phase 1 prototype. Do not silently interpret a missing Phase 1 artifact as completed. Record missing/unverified dependencies and continue independent work with explicitly provisional decisions where safe. If an essential decision or credential is absent, explain the exact owner action needed and report the corresponding acceptance condition as BLOCKED, not passed.

Inspect git status, existing project instructions, root directories, installed tools and existing lockfiles before modifying anything. Do not discard uncommitted changes, reset branches, overwrite existing user-authored work or create competing project roots. No push, remote repository creation, publication, provider-account creation or billable change unless the owner explicitly authorizes that action. Do not perform destructive database changes or modify existing remote resources. Never ask the owner to paste credentials into chat. Use the local ignored environment file instead. Keep development servers bound to loopback by default. No real device-permission requests, collection of private media, payment data, or vulnerability execution. The public store must remain secure by design.

### Phase boundary

Phase 2 implements the infrastructure and reusable primitives. Provide one polished home/foundation preview and representative route shells to demonstrate layouts; reserve full storefront, account, lab, admin and other page implementation for Phase 3. Reserve real registration, login flows, profile CRUD, orders, checkout, product database and business rules for Phase 4; use the provider-supported session client plumbing now, not a fake login. Phase 5 handles comprehensive hardening but basic security constraints apply from the first line of code. Phase 6–9 handle actual education, permissions, simulations, evidence, monitoring and dashboards. Phase 10 handles deployment. No public vulnerable code or exploit toggles, even temporarily. Do not create misleading success states or claim that foundation components are complete features.

## 2. Goals and measurable outputs

G01 — Audit Phase 1 artifacts, map inherited requirements, document gaps and preserve source assets.

G02 — Establish one reproducible Next.js App Router application with strict TypeScript and one lockfile.

G03 — Integrate the actual approved design tokens, fonts, spacing, motion and responsive system into application CSS/Tailwind.

G04 — Establish route, feature, component, library and test boundaries that future phases can extend without major restructuring.

G05 — Establish local Git history and document an appropriate GitHub/branch strategy without unauthorized remote operations.

G06 — Configure development Supabase using a dedicated local or authorized hosted development project and verify a real read using least privilege.

G07 — Separate public configuration, server-only configuration and secrets; commit examples only.

G08 — Create reusable, request-scoped Supabase browser/server utilities and compatible session refresh plumbing.

G09 — Build and demonstrate shared, accessible layout and UI primitives in the approved light theme.

G10 — Implement honest, accessible loading, empty, error, unavailable and not-found states.

G11 — Configure deterministic code-quality and smoke-test commands and actually run them.

G12 — Produce setup docs, evidence, requirement traceability and Phase 3 handoff; stop at the Phase 2 boundary.

## 3. Preflight audit and dependency policy

1. Inventory docs/phase-01/, design/phase-01/, any existing app, git state and repository instructions. Read phase-02-handoff.md, design-tokens.json, route-inventory.csv, components.md, acceptance-checklist.md, verification-report.md and relevant screenshots, if present. Compare Phase 1 design against the approved visual direction; do not replace it with a starter template. Record verified, missing, inconsistent and deferred items in docs/phase-02/preflight.md. Retain the Phase 1 documents as historical evidence.
2. Record OS, shell, Node, npm (or existing package manager), Git and optional Docker/Supabase CLI availability. Provide Windows PowerShell-friendly instructions plus portable alternatives where appropriate. Use a currently supported Node LTS compatible with chosen packages. Record exact resolved versions in the toolchain manifest and lockfile. No global installations or machine-wide config edits without owner consent.
3. Verify stable Next.js, React, TypeScript, Tailwind, ESLint, Supabase JS/SSR and Playwright compatibility using official documentation and package metadata available at implementation. Avoid canary, beta, RC or unmaintained dependencies. Use existing healthy tooling; default to npm for a new repository. Do not mix npm/pnpm/yarn lockfiles. Prefer minimal dependencies and native components over heavyweight UI frameworks.
4. If internet/package installation is blocked, preserve what already exists, implement independent code where possible, record commands and errors. Do not claim packages installed or checks passed when they did not run. Do not bypass TLS verification or disable dependency-integrity checks.
5. Before selecting hosted services, confirm current free-plan terms and quotas. Do not assume free tiers are unlimited or commercial-ready. No Vercel deployment in Phase 2. Supabase may be local development or an existing dedicated hosted free project with owner authorization.

## 4. Target architecture and repository organization

Adapt to actual repository conventions while keeping a single application root. Recommended structure (some folders are future-phase placeholders, not empty-folder requirements):

```text
SecZero/
  SecZero_Complete_Project_Blueprint.md
  SecZero_Phase_01_Codex_Instructions.md
  SecZero_Phase_02_Codex_Instructions.md
  design/phase-01/                  # preserve
  docs/phase-01/                    # preserve
  docs/phase-02/
    README.md
    preflight.md
    scope-and-decisions.md
    toolchain.md
    architecture.md
    route-foundation.md
    design-system-integration.md
    environment-and-supabase.md
    repository-workflow.md
    test-plan.md
    requirement-traceability.csv
    acceptance-checklist.md
    verification-report.md
    phase-03-handoff.md
    evidence/
  src/
    app/
      layout.tsx
      globals.css
      (store)/page.tsx
      (store)/layout.tsx
      (auth)/layout.tsx           # add representative page only if needed
      security-center/           # representative educational shell
      account/                   # no customer data in foundation shell
      admin/                     # no privileged data in foundation shell
      loading.tsx
      error.tsx
      not-found.tsx
      api/                       # no diagnostic secret disclosure
    components/
      ui/
      layout/
      ecommerce/
      security/
      privacy/
      dashboards/
    features/                    # add only used modules; plan rest in docs
    lib/
      env/
      supabase/
        client.ts
        server.ts
        session-refresh.ts
      validation/
      security/
      utilities/
    config/
    types/
    proxy.ts                     # or middleware.ts per installed Next.js version
  supabase/
    migrations/                  # minimal dev connectivity fixture if justified
  scripts/
    check-supabase.*
    verify-repository.*
  tests/
    e2e/
    fixtures/
  public/
    brand/
    images/
  .env.example
  .gitignore
  .editorconfig
  package.json
  package-lock.json              # or existing package manager equivalent
  tsconfig.json
  next.config.*
  eslint.config.*
  postcss.config.*
  playwright.config.*
  README.md
```

Do not make empty folders solely to mimic the tree. Use a documented feature map for planned modules. Avoid duplicate routes across route groups. Route groups do not affect public URLs. Use server components by default; only use client components for interaction, hooks or browser APIs. Avoid marking the root layout as a client component. Keep data access out of presentation components. Define typed public navigation configuration derived from Phase 1; never treat navigation visibility as authorization. Document public, customer-only, admin-only and synthetic lab routes and the intended enforcement layer. Do not expose future protected pages as though authorized. Either omit them until implementation, or render a clearly unimplemented public-safe placeholder with no protected data/actions and explicit future-access notes. Do not call that placeholder an authenticated dashboard.

## 5. Application initialization and build configuration

If there is no application, scaffold Next.js App Router with strict TypeScript, Tailwind, ESLint, a src/ directory and @/* alias. The command below is illustrative, not a mandate to overwrite files:

```text
npx create-next-app@latest seczero-staging --typescript --tailwind --eslint --app --src-dir --import-alias '@/*' --use-npm
```

If using a temporary staging directory, inspect generated files, merge only necessary scaffold files into the existing repository, retain existing docs/assets and remove only temporary files created by this task after successful merge. Do not leave two Next.js roots. Prefer manual initialization inside the existing root when scaffolding would overwrite Phase 1. Review actual supported CLI flags before running. Configure package.json as private, coherent scripts, supported engines where appropriate, consistent module format, and stable dependencies. Keep strict TypeScript enabled; no ignoreBuildErrors, blanket any, global lint suppression, ignored failed tests or --force install workarounds. Use framework-supported config and defaults; do not hardcode obsolete Tailwind config syntax or next lint if unsupported. Use ESLint CLI directly where appropriate.

Required scripts (adapt syntax to actual versions and chosen package manager):

```text
npm run dev             # loopback local development
npm run build           # production compilation
npm run start           # loopback production preview
npm run typecheck       # generate route types if needed, then strict tsc --noEmit
npm run lint            # ESLint, fail on errors
npm run format:check    # if formatter configured
npm run test:e2e        # Playwright smoke suite
npm run check:supabase  # real least-privilege development connectivity
npm run check:repo      # tracked secret/config hygiene checks
npm run verify         # documented deterministic local quality gate
```

verify should run quality checks and smoke tests with a predictable server lifecycle; connectivity can be a separate explicit gate so offline builds remain reproducible. Document any commands that require credentials or downloaded browsers. Do not add deployment automation or unrelated expanded DevSecOps features. A local quality gate is mandatory; a remote CI workflow is deferred unless already approved/present. Never silently change a failing gate into an optional step.

Set root metadata, title SecZero, description and original favicon. No Apple logos or unlicensed assets. No starter framework logo or default lorem ipsum. Set semantic HTML language, layout and viewport behavior. Default all routes to light color scheme. Keep rendering free from external font/image dependency during local build if possible; use licensed local fonts or system stack. Do not introduce external tracking, analytics, paid APIs, real payments, telemetry collection or permission prompts. Respect framework privacy settings and document any relevant default developer telemetry separately; do not globally alter the user's machine settings.

## 6. Design system and reusable foundation

Use the actual Phase 1 token file as source of truth. If unavailable, document provisional defaults rather than claiming approved migration. Preserve original design intent and reconcile names deliberately. A single canonical token system should drive CSS variables and Tailwind utilities, avoiding independently diverging palettes.

| Token | Default if no verified Phase 1 override |
| --- | --- |
| canvas | #FFFFFF |
| surface | #F5F5F7 |
| text-primary | #1D1D1F |
| text-secondary | #6E6E73 |
| accent | #0071E3 |
| protected | #248A3D |
| warning | #B25000 |
| danger | #D70015 |
| typography | Inter if locally licensed/available or system sans-serif |
| card radius | 20–28px, according to Phase 1 |
| action radius | pill-shaped or context-appropriate rounded |
| motion | restrained 200–400ms, reduced-motion alternative |

Verify contrast for actual foreground/background pairs. Adjust semantic tokens or text size where required and document deviations; never assume a hex color is accessible on every surface. Set responsive spacing, content widths, section rhythm, grid, border, shadow, focus ring, disabled states and z-index layering from Phase 1. Implement global CSS with appropriate Tailwind integration for the installed version. Avoid dark theme or theme switcher. Use light technical interfaces for labs, forms and dashboards; no neon or terminal-style storefront. Do not add gratuitous gradients, huge motion libraries or excessive shadows. Prefer subtle hover and focus feedback, with prefers-reduced-motion respected.

### Required reusable components

Implement typed primitives and representative examples; full feature-specific components may be designed/documented for later phases. Follow Phase 1 inventory rather than adding parallel components.

- Button and LinkButton: distinct link/action semantics, primary/secondary/quiet styles, disabled/loading state, accessible icon-only name; no navigation on disabled links masquerading as buttons.
- Container, Section, Stack/layout patterns: responsive max widths and spacing; avoid excessive abstraction.
- Card, ProductCard foundation: image slot, name, demo price, description, proper image alt; no working commerce claims. Use INR formatting via Intl.NumberFormat with explicit locale/currency.
- Input, Label, FieldError, Select or equivalent native forms: associated labels, error descriptions, keyboard focus and appropriate attributes.
- IconButton, Dialog/confirmation dialog: accessible labeling, focus containment/restoration, Escape close where appropriate, safe cancel and scroll behavior. Prefer reliable accessible primitives already in project, not bespoke broken focus traps.
- Status, SimulationNotice: text + icon + color; distinguish unknown/unverified, client-observed, server-confirmed and simulated. Do not create a protected badge without evidence.
- Skeleton, EmptyState, ErrorState, NotFoundState: no fake metrics, no spinner forever, announce meaningful status without noise.
- Breadcrumbs, Header, Footer, mobile menu: semantic landmarks, skip link, meaningful current page, logical keyboard sequence and responsive behavior.
- PageIntro or equivalent editorial heading pattern: strong whitespace, clean typography, meaningful title hierarchy.
Use typed props, composition, accessibility defaults, and consistent variant conventions. Do not install paid component kits or copy Apple's proprietary assets. Avoid unnecessary generic UI dependencies. Create a representative local component preview (documented dev-only page or isolated preview) containing each implemented variant, empty/error/disabled states, typical typography and responsive examples. It must not leak configuration or privileged data. If exposed in production by design, label as non-sensitive design reference; prefer dev-only with production not-found behavior. Preserve Phase 1 static prototype separately.

### Shared layout implementation

Implement root layout and storefront shell plus at least one educational shell to verify a coherent brand across both page families. Implement responsive header (original mark, store/security/privacy/attack navigation as appropriate, account/cart affordances), footer (project demo disclosure, navigation, privacy link placeholder), desktop and mobile interaction. Links to unimplemented destinations must either route to a clear safe coming-soon shell or be visibly unavailable, not return accidental broken pages or fake success. Use exact route inventory and document representative vs deferred pages. No fabricated shopping cart count or admin analytics. The home preview should be polished, not the full Phase 3 store: e.g., approved hero, small seeded local demo card row, and educational entry point with clear future-state labels. Avoid duplicating all Phase 3 work. Implement safe placeholders for approved routes only where helpful to test navigation; do not collect sign-in data. Test reduced motion, keyboard navigation, focus order, mobile menu and no horizontal overflow at 320/390/768/1024/1440px or actual Phase 1 breakpoints.

## 7. Supabase development foundation

### 7.1 Choose and document connection mode

Preferred: local Supabase stack if Docker and compatible CLI are available and the owner permits local services; otherwise dedicated hosted Supabase development project on an authorized free account. Never use a production project or unrelated database for a smoke test. If owner setup is needed, document steps to create a free development project and obtain project URL and publishable key from the provider dashboard, then enter them into .env.local without sharing in chat. Verify current free-plan availability. Do not sign up, enable billing, open ports, change remote settings or create remote resources without authorization. Do not run remote migrations without explicit permission. Local migration may run against a confirmed disposable local development project only. Do not reset an existing database.

Record selected mode and actual status separately: package installed, environment valid, request sent, endpoint reachable, database read verified. A DNS response, HTTP 401, auth endpoint response or successful construction of a client is not proof of database connectivity. Missing credentials are an explicit blocker for connection acceptance; local app and static tests should still work. No mocked success substituted for a real connection.

### 7.2 Environment-variable contract

Commit .env.example with placeholders (no real project identifiers or key material), for example:

```dotenv
# Local or dedicated hosted development project. Copy to .env.local.
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
# No elevated key required for Phase 2.
```

Use current provider-supported publishable key; if existing project uses a supported legacy anon key, document exact name and migration plan instead of maintaining ambiguous fallback behavior. A publishable/anon key is intentionally client-visible and not a replacement for authorization; still avoid committing project-specific values. Never expose a secret/service-role key in NEXT_PUBLIC_*, browser bundles, logs, screenshots or examples. Do not require an elevated key, database password or direct DB URL for normal application connectivity. If a future server-only key is necessary, add it only under separate approval and server-only module. No secret fallback constants or shared credential files.

Create public configuration parser and server-only configuration boundary; validate expected URL protocol and nonempty values, allow loopback HTTP only for authorized local development. Provide sanitized missing-variable diagnostics naming fields, not values. Do not force configuration during static compilation for pages that don't use Supabase; validate when the relevant service is invoked. Do not dynamically index process.env on the browser when framework needs static public variable references. Handle missing environment gracefully with an explicit unavailable state. Never log raw env, keys, cookies or authorization headers. .gitignore should cover .env* except examples, local provider artifacts that contain credentials, build output, package caches, screenshots with sensitive data and local test results as appropriate. Document safe environment handling for Windows and other systems; don't put keys in shell history or command arguments.

### 7.3 Client and server utilities

Use official compatible Supabase packages (@supabase/supabase-js, @supabase/ssr or the current officially supported equivalent for Next.js). Follow current provider guidance for cookie integration, not deprecated auth-helper tutorials. Separate browser factory and request-scoped server factory, with shared public configuration validation. Browser client creation only where used; server client must not be a global singleton sharing user sessions. Keep server-only utilities inaccessible to client imports. Integrate session refresh using installed framework conventions (proxy.ts in versions that use proxy, middleware in older supported versions). Ensure cookie reads/writes and refreshed response propagate correctly. Narrow matcher to required app routes and exclude static assets; no unnecessary session refresh for requests with no auth need. Missing env must not make public pages crash. Do not treat refresh middleware as sole authorization layer. Use provider-recommended verified claims/user validation on the server when future protected functionality is implemented; do not authorize from an unverified client-supplied session or getSession() alone. Avoid shared caching of personalized responses. Do not invent custom JWT signing, hashing, token persistence or auth flow. Document actual cookie mechanics honestly; do not claim HttpOnly configuration if provider integration does not support it as described. No actual signup/login UX or real customer persistence yet. No fake authenticated user, hardcoded admin identity or client-controlled role.

Prepare typed data access boundaries, reusable error classification (configuration missing, auth required, denied, transient failure) and sanitized error handling. If generated DB types are available for the selected authorized dev schema, generate them using supported tooling; otherwise document pending schema and use typed minimal fixture types rather than fake full production schema. Do not create all commerce tables or RLS policies prematurely; Phase 4 owns that schema. Any Phase 2 database fixture must have RLS and explicit least-privilege grants from inception.

### 7.4 Real connection smoke test

Implement check:supabase as local script, not an unauthenticated production diagnostics endpoint. It must validate environment, make a bounded request with the publishable key, and return nonzero on missing config, request error, timeout or unexpected data. For real database read, use a dedicated harmless development-only fixture containing a single non-sensitive sentinel value. If no existing approved read-only test resource exists, propose an auditable migration for the local/authorized dev instance: dedicated table with a single fixed sentinel row, RLS enabled, SELECT only for intended test role(s), explicitly restricted write privileges, no personal information and no elevated key in client. Do not apply remotely unless authorized. Alternatively use an already authorized non-sensitive read-only resource and record its expected result. Verify exact expected sentinel result; no broad queries or database enumeration. Verify anonymous write denied on disposable fixture using a bounded safe operation only if authorized; otherwise inspect grants/policy and mark dynamic denial test pending. Do not run attack tests or alter unrelated records. Document fixture purpose, environment, removal plan and do not include it in production deployment by default. Record timestamp, command, selected mode and sanitized result without URL/key/row dumps. A successful Auth API reachability check alone may be recorded separately, not substituted for database verification. If no local stack or credentials exist, still create documented scripts and migration proposal and mark G06 and acceptance A06 BLOCKED. Do not label Phase 2 complete until owner supplies setup and real read passes.

## 8. Version control and code hygiene

Inspect existing repo and remote metadata without printing credential-bearing URLs. If no Git repo exists, initialize locally after ensuring correct root and .gitignore. Do not create nested repositories. Document main as stable branch, optional develop only if existing workflow calls for it, and short-lived feature branch such as phase/02-foundation. Follow existing branch policy; do not switch branches if doing so risks uncommitted user work. Use small logical commits only if owner authorizes committing or existing instructions allow it. Never force push, publish, rewrite history or automatically create remote repos. Provide commands for owner to create/connect private GitHub repository when desired; public portfolio publishing is Phase 10 or separate explicit request. No remote push now.

Add .editorconfig, consistent line endings, formatting policy and ignore rules. Verify tracked file list and staged changes for environment files, private keys, tokens, credential-bearing URLs, auth cookies and accidental build/test artifacts. check:repo should identify suspicious file paths/patterns without printing sensitive values; distinguish placeholder examples from actual values. Inspect existing tracked history where appropriate without dumping secrets; report scope of scan and limitations (a pattern scan is not proof that all secrets are absent). If a real secret is discovered, stop any publication, report its file/path without value, recommend owner revoke/rotate and coordinate remediation; do not rewrite history without approval. No credential screenshots. Ensure local test artifacts only contain synthetic or redacted values. Document dependency audit results if available; do not run blind npm audit fix --force or silently ignore critical advisories. Avoid broad network access or enabling extra automated services.

## 9. Error, loading and unavailable state architecture

Use framework conventions (loading.tsx, error.tsx, not-found.tsx and root/global error handling if appropriate). Error boundaries should present safe recovery actions and generic user-facing text; no server stacks, secret strings, database SQL or raw error messages in rendered output. Use safe internal logging without secrets and do not invent event analytics yet. Keep errors distinguishable from an empty result or not-found. Provide explicit retry only where it actually retries; no success message for retry until resolved. Handle route not found with appropriate status where framework semantics allow; test unknown direct path. Support missing/invalid Supabase config on service-dependent demo checks without breaking public app. No public endpoint that returns environment values, DB internals, host machine info, version dumps or secret diagnostics. Use local script for diagnostics. Document error boundaries and planned security response mappings for later phases. Ensure all states match the light theme and accessibility requirements.

## 10. Initial automated checks and evidence

Create deterministic smoke tests with Playwright and framework-compatible browser tooling. No external site testing, no ZAP scan or vulnerable exercise in this phase. Prefer stable selectors by role/name; avoid fixed sleeps. Tests must run against loopback dev or production preview with a controlled server and no live account. Use a clean temporary browser context, synthetic fixtures and no access to real device APIs. Verify:

T01 — Dependency install via lockfile (npm ci or equivalent) succeeds where environment permits; record exact versions.  
T02 — App opens on local URL; title, hero and navigation visible; no default scaffold residue.  
T03 — Production build passes with normal strict checks; production preview serves home route.  
T04 — Typecheck and lint pass; formatting check if configured.  
T05 — At least one representative educational route and shared layout render; links resolve or show explicit forthcoming state.  
T06 — Desktop and mobile menu behavior, keyboard traversal, focus visibility, accessible labels and no unexpected overflow.  
T07 — Representative UI variants and design tokens render; no dark-theme override; reduced-motion honored.  
T08 — Unknown URL not-found state and safe error/loading/unavailable state examples work; errors do not expose internals. Use dev-only controlled fixture or isolated component test, no intentional public crash endpoint.  
T09 — Missing Supabase configuration does not break public page/build; connectivity script exits nonzero with sanitized message.  
T10 — Real dev database read succeeds with publishable key and expected sentinel, only when environment available; otherwise report BLOCKED. Never use mocked response as pass.  
T11 — No unexpected camera/mic/geolocation/notification/screen/clipboard permission request; no private-media transmission or analytics service; inspect relevant runtime calls/network during smoke test.  
T12 — Repository hygiene script and manual review report no detected committed credentials; examples ignored rules verified; elevated keys absent from client imports and output.  
T13 — All Phase 1 artifacts preserved and traceability updated; actual route and component inventory matches implementation.

Use browser screenshots of home desktop, home mobile, educational shell, component preview and not-found state. Include actual viewport and route in filenames or manifest. Use Playwright screenshots if browser available; never fabricate screenshots. For accessibility, run applicable automated checks if a suitable free tool exists plus manual keyboard review; report limited coverage rather than claiming WCAG certification. Inspect browser console errors and network failures; distinguish expected missing-config state from unexpected errors. Validate at least one production-mode page. Store sanitized test summaries, exit codes and actual logs in docs/phase-02/evidence/; ignore large transient test output or keep only intended evidence. No screenshot of .env.local or provider secret panels. Record each test PASS/FAIL/BLOCKED/NOT APPLICABLE with command, environment, actual outcome and evidence path. Fix failures within scope and rerun affected checks. Do not silently skip tests, invent data or mark a blocked test passed. Include any flaky behavior and limitations.

## 11. Documentation and Phase 3 handoff

Write root README for first-time developer (Windows and portable instructions): prerequisites and tested versions, clone/open local workspace, install lockfile, copy .env.example to .env.local, optional local Supabase CLI/Docker setup or owner-authorized hosted config, local dev/start commands, tests, expected outputs, common troubleshooting and project phase status. Explain why public URLs and publishable keys differ from secrets and why RLS is needed. Provide instructions for running app without configured backend and obtaining actual connection verification; no sensitive values. Explain port conflicts, Node version incompatibility, package-manager issues, missing Playwright browsers and invalid environment without machine-wide destructive steps. Make configuration steps accurate for installed versions.

architecture.md: component boundaries, browser/server/database data-flow diagram, trust boundaries, planned route access, current actual functionality vs future, server-only imports, no public vulnerable lab connection. toolchain.md: exact resolved packages, commands and compatibility evidence. design-system-integration.md: token mapping to CSS/Tailwind, component variants, deviations and screenshot links. environment-and-supabase.md: development mode, safe setup, client/server behavior, fixture policy, verified/blocked status and cleanup plan. repository-workflow.md: branch naming, remote steps requiring approval, ignore policy and scan scope. route-foundation.md: map Phase 1 routes to current shell/implemented/deferred status, access class, future ownership; include actual URL for preview. test-plan.md: test IDs and commands. scope-and-decisions.md: all defaults, exceptions and postponed decisions. requirement-traceability.csv: columns requirement_id,source,goal,artifact,test_id,status,evidence,notes; map blueprint Phase 2 and all acceptance gates. acceptance-checklist.md: per-gate status and evidence. verification-report.md: environment, commands, exit codes, screenshots, defects fixed, unresolved blockers, limitations. phase-03-handoff.md: what works, exact paths, component API/examples, route map, how to add pages, fixture data conventions, Supabase status, Phase 3 frontend tasks, and explicit not-yet-implemented items. Provide artifacts index in phase README. Preserve Phase 1 docs unchanged except owner-approved status references; do not retrospectively claim Phase 1 passed.

## 12. Mandatory acceptance criteria

A01 — Blueprint and Phase 1 outputs inspected; inherited design/routes documented, gaps identified and original artifacts preserved.  
A02 — Single local Next.js App Router project runs; stable compatible versions and reproducible lockfile recorded.  
A03 — Strict TypeScript, lint and production build pass without suppressed errors. Format check passes if configured.  
A04 — Apple-inspired light theme integrated from Phase 1 tokens; representative layouts and UI components responsive, accessible and verified.  
A05 — Git repository strategy documented; no destructive operations, unauthorized publication or competing roots.  
A06 — Real least-privilege Supabase development database read verified without exposing secrets. Missing connection setup is BLOCKED, not PASS.  
A07 — Environment example uses placeholders; actual config ignored, validated and sanitized. No elevated key exposed or needed.  
A08 — Browser/server utilities and appropriate session refresh plumbing implemented and consistent with supported framework/provider version; no fake auth or production data access.  
A09 — Shared layout, representative routes, navigation and error/loading/not-found/unavailable states work with honest placeholders; full Phase 3 deferred.  
A10 — Automated smoke and code-quality tests executed; actual outcomes recorded, failures addressed or blockers explicit.  
A11 — Repository review finds no detected credentials within documented scope; no raw secrets in logs/evidence/client; any discovery handled safely.  
A12 — No device capture, real payments, attack execution, public vulnerable services, deployment or unapproved paid dependencies/expansions.  
A13 — Documentation, traceability, setup instructions, evidence and Phase 3 handoff complete and accurate.

All mandatory conditions must PASS to declare Phase 2 COMPLETE. If a condition is blocked by owner-only setup or missing tooling, report PARTIALLY COMPLETE/BLOCKED with exact outstanding tasks; preserve working artifacts and do not begin Phase 3 automatically. Do not interpret success of the app build as proof of authentication, database authorization or full security. Treat initial checks as limited evidence.

## 13. Execution sequence and final reporting contract

Execute in this order: inspect Phase 1 and workspace → resolve compatible tooling → scaffold/merge app → integrate tokens and layout/components → add route/state foundation → configure ignored env and Supabase clients → prepare and run authorized connectivity check → configure Git hygiene and tests → run checks/inspect browser → fix in-scope defects → rerun → document evidence and handoff → stop. Independent tasks may proceed while owner-only connection setup is blocked, but never falsify the acceptance result. Avoid repeated work and unnecessary confirmations; ask only when genuine authority, secret setup or irreversible decisions require owner action. Do not leave unfinished TODOs in required foundation components without a documented blocker.

Final response to owner must include: overall status (COMPLETE/PARTIALLY COMPLETE/BLOCKED), inherited Phase 1 status, actual local URL and launch commands, exact versions, files created/modified, design integration evidence, Supabase mode and verified read outcome, test command/exit code summary, A01–A13 table, unresolved blockers and owner action if needed, scope exclusions and next-phase handoff path. Do not claim work performed unless evidence exists. Do not deploy, push or proceed into Phase 3. Preserve all completed work.

## 14. Official implementation references

Consult at implementation time and record versions/date checked. These references inform engineering defaults, not additional scope or permission to create resources.

- Next.js installation and App Router: https://nextjs.org/docs/app/getting-started/installation
- Next.js project foundations: https://nextjs.org/docs/app/getting-started
- Supabase SSR: https://supabase.com/docs/guides/auth/server-side
- Supabase Next.js SSR clients: https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs&router=app
- Tailwind: https://tailwindcss.com/docs/installation
- Playwright: https://playwright.dev/docs/intro
- Git: https://git-scm.com/docs

End of Phase 2 specification.
