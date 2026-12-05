# Design-system integration

The approved [JSON tokens](../phase-01/design-tokens.json) define the palette and scales. The foundation consumes the corresponding [Phase 1 CSS custom properties](../../design/phase-01/tokens.css). Application CSS and Tailwind aliases should reference those values so a role such as “muted text” always resolves to the same color. The prototype and its original artwork remain independently reviewable.

| Phase 1 roles | Foundation use | Approved values or behavior |
| --- | --- | --- |
| page, raised, subtle, stage | Page, cards, editorial surfaces, product hero | White, #F5F5F7 and #DFE0F7 |
| ink, muted, accent, hover, active, focus | Body, secondary description, primary action and keyboard outline | #1D1D1F, #555866, #005FC7, #004EAA, #003C86 and #004CBA |
| info, protected, warning, error; corresponding tinted surfaces | Source and state descriptions | Use explicit status text and an icon. A component specimen represents a visual state; an actual server-confirmed event needs trusted evidence. |
| sans, hero, section, body, caption, measure | Type hierarchy and editorial width | Installed system sans. Hero uses clamp(2.5rem, 5.25vw, 4.9rem), sections clamp(1.85rem, 3.5vw, 3.35rem), prose 69ch. |
| space, layout | Section rhythm, card gaps and gutters | 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px scale; 1376px maximum container; 16–80px fluid outer gutter. |
| card, field, pill | Editorial/product surfaces, inputs and actions | 24px, 10px and 999px radii |
| shadow, header, dialog, motion | Restrained depth, layering and transition timing | Subtle approved shadow, sticky-header layer 10, dialog layer 20 or native modal layer, 220ms motion preference. Reduced motion removes transitions. |

The verified foreground/background pairs include white on accent at 6.07:1, ink on the hero stage at 12.94:1, muted on the subtle surface at 6.49:1, error on its tint at 6.54:1, and the focus color on the hero stage at 5.89:1. These numbers refer to the approved colors. Runtime rendering, interactions, responsive layout and additional checks have their own Phase 2 evidence. [Phase 1 color calculations](../phase-01/evidence/static-checks.json) · [Phase 2 verification](verification-report.md)

## Component consumers and variants

| Consumer | Foundation pattern | Review behavior |
| --- | --- | --- |
| Store homepage | Container and section spacing, PageIntro, hero, demo ProductCard | Product illustration has meaningful alternative text. The seeded display price uses INR. The button or link label describes an available action. |
| Site navigation | Header, footer, crumbs, mobile menu and skip link | Current location is meaningful; menus remain keyboard operable. A visitor can navigate home from a missing route. |
| Form and dialog specimens | Visible label, input/select, described field error, icon button and confirmation | Use native labels and button/link semantics. Escape restores focus. Disabled controls and loading text expose the actual state. |
| Public education shell | Intro, light surfaces and status/SimulationNotice | Explain the status in words. The learning shell carries no live incident or verified security claim. |
| Loading, empty, unavailable, error and not found | Static skeleton and scoped state messages | Explain missing data, temporary unavailability or recovery independently. Access to a working store or provider does not follow from rendering a specimen. |

The reusable examples are grouped at [the component reference](http://127.0.0.1:3000/style-guide). Phase 3 can add galleries, quantity controls, consent timelines, dashboards and feature-specific compositions using the [inherited inventory](../phase-01/components.md).

The original SecZero lockup and the product illustrations retain the source proportions and provenance. Static public copies used by the app derive from [the asset ledger](../phase-01/content-and-assets.md). The foundation deliberately reduces the full design's interactions to a small approved route set. The hero, native typography, indigo finish and stacked mobile composition carry forward without adopting a framework starter theme. [Desktop reference](../phase-01/evidence/home-1440.png) · [Mobile reference](../phase-01/evidence/home-390.png) · [Phase 2 capture index](verification-report.md)

