# Phase 3 handoff

Use the [verification report](verification-report.md) and [acceptance checklist](acceptance-checklist.md) first. The independent Supabase gate must pass and the owner must approve progression before Phase 3 starts.

1. Map new page work to [the inherited route projection](route-foundation.md). Add server component pages inside the matching route group. Avoid a second page for the same public path. Reuse the shared root, education layout and storefront container.
2. Compose PageIntro, Breadcrumbs, Section, Card and Stack styles from `src/components/ui/primitives.tsx`. Use LinkButton for destinations and Button for actions. For example, `<LinkButton href="/shop" variant="secondary">Shop</LinkButton>`. Put interactive state in a small client component and associate validation feedback with its field.
3. Extend typed fictional fixtures beside their consumers until actual data services are approved. Copy the ProductPreview shape, store price in integer paise, supply meaningful alt text, and use original approved assets and INR formatting. Never fabricate owners, completed orders, verified controls or metrics.
4. Compare home, forms and educational content with Phase 1 visual evidence. Preserve landmarks, skip link, native modal behavior, visible focus, responsive reflow, recovery states, reduced motion and explicit source labels. Add representative page tests to `tests/e2e/foundation.spec.ts` or feature-specific smoke files.
5. Real auth, account ownership enforcement and persistence remain future work. `src/lib/supabase/` contains factories and session refresh plumbing. `supabase/dev-fixtures/foundation.sql` is a development-only proposal. The product order/profile schema, privileged operations, payments, lab execution and deployment are outside this handoff.

Launch details and the single local quality gate are in the [developer README](../../README.md). The complete original local design remains available under [design/phase-01](../../design/phase-01/index.html).
