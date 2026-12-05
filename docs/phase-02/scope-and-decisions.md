# Scope and decisions

| Choice | Reason and boundary |
| --- | --- |
| Initialize manually at the existing root | Preserve both master inputs and the complete Phase 1 prototype. Avoid overwriting existing work with a starter. The owner’s Phase 2 specification is also archived at root. |
| Node 24 LTS and npm | The machine default was Node 20.11.1. The existing bundled Node 24 runtime meets dependency requirements without a machine-wide installation. |
| Use current ESLint CLI and Next.js rules | Avoid the unsupported ESLint 9 line. The official Next plugin supplies framework rules, TypeScript ESLint covers typed source, and ESLint covers JavaScript scripts. |
| Keep only used modules | Home fixtures live beside the product card. The route projection documents future account/commerce/privacy/admin feature boundaries. A full feature tree and data schema wait for their phases. |
| Public component reference | Its fixed examples contain no project configuration, customer information or privileged controls. It can be tested against the production build. Real error boundaries remain separate from preview specimens. |
| Use existing design assets locally | Import approved CSS tokens directly. Hero, three cards and header artwork come from Phase 1. Keep a single light color scheme and a system font. |
| CLI-only database gate | The URL, publishable key and explicit target mode select a dedicated development fixture. No account, project, remote mutation or schema reset was authorized. |
| Git history | An unborn branch and untracked Phase 1 work were inherited. Leave staging and creation of commits to explicit owner authorization. |
| Private local test artifacts | Ignore temporary build/test files. Keep synthetic browser captures and sanitized command evidence for repeatable review. |
| Telemetry | The Next CLI wrapper sets NEXT_TELEMETRY_DISABLED for its process tree. No application trackers or global machine configuration. |

No fees were incurred for software or services. Full storefront and dashboard pages belong to Phase 3. Real auth, profile and checkout writes belong to Phase 4. Control testing, education, device permissions, scenarios, evidence and analytics remain in their original later phases. Publication stays in Phase 10.
