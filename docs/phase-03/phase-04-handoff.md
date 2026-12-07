# Phase 4 handoff

Start the local frontend with `npm run dev` and open [the store](http://127.0.0.1:3000/), [catalogue](http://127.0.0.1:3000/shop) or [review directory](http://127.0.0.1:3000/gallery). Use the [verification report](verification-report.md) and [route inventory](route-inventory.csv) as the implementation baseline.

| Current boundary | Phase 4 task |
| --- | --- |
| src/features/catalogue/data.ts, catalogue/pages.tsx and ProductCard | Replace published product reads with typed queries. Preserve stable product IDs, category slugs, licensed imagery, stock and missing-product behavior. |
| src/features/cart/state.tsx and cart/pages.tsx | Only reviewed product IDs and quantities can become cart input. Validate ownership, allowed products and positive integer bounds. Recompute price, tax, shipping and availability server-side. Atomically reserve stock, snapshot line prices and write an idempotent order. Discard demo receipts and fictional addresses. |
| src/features/account/data.ts and account/pages.tsx | Implement actual sign-in, registration, verified server identity, profiles, addresses and owned order queries. Replace preview-only forms at canonical URLs only when guards and RLS are tested. Verify object-level access per request. |
| Photo and preferences components | Obtain separate informed consent for camera access, file selection and actual submission. Validate type, size and content server-side. Apply private storage access, retention and deletion. Confirm owner-approved privacy copy before real optional integrations. |
| next.config.ts redirect list, src/proxy.ts and src/lib/supabase | Keep the dedicated development project separate. Close Phase 2 A06 with an approved real sentinel read. Verify claims, customer ownership and least-privilege RLS. Replace a canonical deny redirect only when the new operation has server-side enforcement. |
| Read-only preview administration and case records | Retain as explicitly educational fixtures, restrict or remove from release according to owner decision. Future admin functions need verified roles, authorization on every action and audit controls. Private runs must enforce run ownership. Never use these fixtures as production seed records automatically. |

Outstanding inputs include a designated development database, approved portfolio details and contact links, real catalogue/media rights, fulfillment and tax rules, draft policy review, and test identities for authenticated integration. Live permission experiments, execution, evidence, analytics and deployment retain their later phase assignments. No provider records or server transactions were created in Phase 3.

Use the [component inventory](component-inventory.md), [fixture contracts](fixture-contracts.md) and [state matrix](frontend-state-matrix.md) when replacing a local behavior. Keep the existing synthetic regression suite and add distinct integration tests for real data access.
