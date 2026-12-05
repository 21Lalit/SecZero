# Component inventory

The [component studio](../../design/phase-01/index.html#/style-guide) is an interactive entry point. Shared rendering primitives live in [ui.js](../../design/phase-01/ui.js); domain patterns and state transitions live beside their consumers. Conceptual props below define a future typed API.

| Component | Core data and variants | Consumers | Responsive and accessibility behavior |
| --- | --- | --- | --- |
| Wordmark / global shell | brand, home target, menu groups, cart quantity, account entries | Every route | Legible lockup; labelled icon buttons, skip link, compact menu and focus return. |
| Breadcrumb / section nav / footer | current route, ancestors, authorized destinations, settings link | All inner routes; account and admin shells | Wrap long labels, aria-current, sidebar becomes disclosure, footer stays light. |
| Hero / category rail | product, image, title, primary/secondary target; category slug and label | Home, shop | Reorder art after copy; categories wrap; single h1. |
| Product grid / card / price / stock | slug, name, finish, image, INR, available units, category | Home, category, related products | One to four columns. Name and price textual. Entire card is one link. |
| Gallery / quantity / cart line | product, selected view, unit price, count, remove request | Product, cart, checkout | Paired panes stack. Disable unavailable quantities, announce bag change, confirm removal. |
| Search / filter drawer / sort / pagination | query, active category, order, page, result count | Global search, shop, event lists | Native input/select, explicit Apply, Escape, clear filters, disabled page boundaries. |
| Labelled field / form feedback | label, fixed value, options, invalid, message ID, pending | Checkout, identity, account and admin | Visible label and associated correction; fixed examples avoid sensitive input. |
| Action / icon / link / toast | label, destination or action, disabled, status | All shells | Semantic links for navigation, buttons for local mutations, visible outline, polite confirmation. |
| Modal / confirm / tabs / accordion | title, opener, actions, selected tab, expanded | Menu, filter, deletion, studio, gallery | Native dialog and details, Escape, labelled role tablist, arrow keys and focus restoration. |
| Loading / empty / error | context, message, retry or alternate destination | Design-state selector and operation results | Static skeleton plus readable status. Empty states have a next action. |
| Consent banner / preferences | necessary, functional, analytics, previous choice | Home, cookies, account privacy | Independent checkboxes, persistent footer entry, equal accept/reject prominence. |
| Permission explainer / active indicator / Stop | purpose, alternative, decision, active, transfer, retention | Six experiments, profile camera | Continue precedes decision. Active label and Stop share the main panel. |
| Lifecycle rows / event timeline | time, event, intended producer, evidence status | Privacy, exposure and account privacy | Keep fictional status visible. Field labels repeat on mobile. |
| Scenario card / control brief | case ID, category, difficulty, feature, layer, related slug | Attack Lab, Security Center | Cards navigate to distinct briefs. Planned, simulated and expected outcomes use text. |
| Evidence table / severity / impact | run, scope, redacted fields, source, CIA, hypothetical harm | Result, impact, report, event explorer | Responsive labelled records, incident banner, explicit unknown fields. |
| Remediation / retest | cause, recommended control, verification expectation, feature target | Lab and admin tracker | Separate protected outcome preview and future evidence. Route back to original feature. |
| Metric / chart / dashboard filters | value, definition, grouping, period, future source | Admin, analytics, privacy analytics | Numbers accompany bar lengths; stacked reading order on phone. No real telemetry. |
| Admin table / editor / audit | field labels, synthetic rows, role, proposed change, confirmation | Operations and restricted role management | Tablet sidebar collapses. Mobile rows become labelled records. Privileged transitions have a synthetic audit design. |

Use the route inventory's template column to identify all individual consumers of a shared family. Store views never import admin mutation controls. Data fixtures can be replaced independently of semantic markup.
