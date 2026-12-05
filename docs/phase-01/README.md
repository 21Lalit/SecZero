# SecZero · Phase 1 design review

Open [the local prototype](../../design/phase-01/index.html) in a browser. Choose **Design gallery** in the footer to browse every screen or enter the synthetic administrator preview. **Design states** at the bottom of a page exposes its recovery and boundary examples. Reload to restore the seeded catalogue, bag and account.

On Windows, from the project root:

```powershell
Start-Process .\design\phase-01\index.html
```

Viewing requires only a modern browser with JavaScript enabled. Everything ships in the folder and works over a file URL. Node, Playwright and Chrome are needed only to reproduce the supplied QA evidence.

| Review area | Artifacts |
| --- | --- |
| Authority and scope | [Master blueprint](../../SecZero_Complete_Project_Blueprint.md), [owner instructions](../../SecZero_Phase_01_Codex_Instructions.md), [scope and decisions](scope-and-decisions.md) |
| Visual language | [Brand direction](brand-and-visual-direction.md), [design tokens](design-tokens.json), [design system](design-system.md), [component inventory](components.md) |
| Architecture | [Sitemap](sitemap.md), [route inventory](route-inventory.csv), [navigation and access](navigation-and-access.md), [page specifications](page-specifications.md) |
| Behavior and content | [Journeys](user-journeys.md), [interaction states](interaction-and-state-specs.md), [content and asset ledger](content-and-assets.md), [responsive accessibility](responsive-accessibility.md) |
| Evidence and handoff | [Traceability](requirement-traceability.csv), [acceptance checklist](acceptance-checklist.md), [verification report and screenshots](verification-report.md), [Phase 2 handoff](phase-02-handoff.md) |

## Review paths

- **Customer** — Shop → Halo One → bag → mock checkout → confirmation → order history.
- **Privacy** — Shop → Scan a product label → camera grant preview → two-minute reveal → Stop → confirm a test submission → inspect and delete the fictional receipt.
- **Security** — Security Center → tour → order ownership scenario → impact → remediation → protected retest.
- **Administrator** — Design gallery → Synthetic administrator preview → Overview → security events → event detail → remediation. Review the audit log after changing a sample record.

## Changed files

The root contains the preserved master blueprint and the owner’s Phase 1 specification. `design/phase-01/` contains the HTML entry, two stylesheets, nine classic scripts and eight original SVG assets. `docs/phase-01/` contains this review index, fifteen other Markdown/JSON/CSV design and handoff records plus the acceptance and verification records. `evidence/` contains the reproducible check scripts, raw results and real screenshots. The design prototype is local and costs ₹0 in additional services or software.
