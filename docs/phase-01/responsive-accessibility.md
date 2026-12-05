# Responsive layout and accessibility

SecZero uses one light theme and the same reading order across screen sizes. Keyboard, touch, magnification and reduced-motion use are design requirements. This document specifies what to review. Actual passes, failures, environment details and limitations belong in the [verification report](verification-report.md) and [acceptance checklist](acceptance-checklist.md).

## Layout contract

| CSS viewport | Store and product detail | Education, account and administration |
|---|---|---|
| 320 and 360 px | One catalogue column. Stack hero copy and art, detail image and purchase panel, cart lines and checkout sections. Wrap category names and prices. | Compact section navigation and one main column. Each table record retains its field labels. Let actions and long identifiers wrap. |
| 390 px | Two product columns where names, stock and price fit. Header keeps the compact menu and utilities. Hero copy precedes the art. | Single column. Keep the resource status, stop control and submission decision adjacent in reading order. |
| 768 px | Two catalogue columns and paired detail panels. Keep the compact header and expandable filter controls. | Use compact section navigation. Keep result evidence readable and allow actions to wrap. |
| 1024 px | Three catalogue columns. Use full navigation where the labels fit, with the active page indicated. | Restore section sidebar and a flexible main column. Use labelled table headers. |
| 1440 and 1920 px | Four catalogue columns and a bounded editorial stage. Centre the content within its maximum width. | Cap reading measure at 69 characters. Use the available width for evidence and supporting panels while keeping primary actions near their context. |

The mobile, tablet and desktop composition uses 4, 8 and 12 conceptual columns. Content groups span those columns according to their reading order. The stylesheet changes layout at 370, 620, 850 and 1050 px. Use the semantic spacing, width, radius and fluid type from [design tokens](design-tokens.json). Preserve enough vertical room for wrapped headings, validation copy, identifiers and status labels. All categories, permission alternatives, user actions and consent choices must remain reachable at every width.

## Semantics and content

| Surface | Required behavior |
|---|---|
| Shell | Declare the page language. Use a header, named navigation, one main landmark and a footer. Give each route a descriptive document title and primary heading. Group related sections below that heading. Keep breadcrumbs in navigation and indicate the current destination. |
| Images | Describe a significant product view or new gallery detail. Give purely decorative or repeated artwork an empty alternative. The logo link needs an accessible destination name. The fictional profile or camera illustration must identify its sample status. |
| Product browsing | A product link must communicate its name. Associate quantity, search, sort and filters with visible names. Expose current filter and selected gallery image without relying on color. Show the price, currency, unit basis and stock as text. |
| Forms | Name every control and group related choices. Associate specific errors with the affected field. Preserve valid selections when an error occurs. A submit error should explain the corrective action. A generic sign-in error should accept retry without disclosing account existence. |
| Consent and privacy | Present optional choices with comparable prominence. Read out permission, resource state, transmission and retention as four distinct concepts. Active and Stop must be available together. Provide the manual alternative in the same context. |
| Labs and events | Include “SIMULATED SECURITY INCIDENT” as text. Label event provenance in each row, attach record fields to header labels, and preserve redaction at compact widths. Distinguish hypothetical consequences from fictional evidence. |
| Metrics and charts | Provide a metric name, value, unit, period and source. A chart requires a text equivalent with the same sample values or ordering. Severity and change need a word or symbol in addition to color. |

## Keyboard and focus contract

Start a fresh page and use Tab, Shift+Tab, Enter, Space, arrows where native controls support them, and Escape. A reviewer should be able to complete each [user journey](user-journeys.md) with those keys.

1. The first Tab reveals Skip to content. Activate it and check main receives focus without changing the intended route. Sticky navigation must leave the focused element visible.
2. Traverse the global header in DOM order. Controls must expose their purpose without tooltips or hover. Opening the compact navigation or filter panel must expose the choices and a close mechanism.
3. On route changes, orient the keyboard user to new content. In-place filter and quantity changes should keep focus on the relevant control or a logical replacement.
4. Open a dialog, read its title and check the initial focus. For a destructive action, the safer choice is a suitable initial target. Tab and Shift+Tab must remain inside a modal. Cancel and Escape should restore focus to the opener when it still exists. After removal, focus should land on the next sensible item or empty-state action.
5. A native disclosure opens with Enter or Space. Its heading communicates the expanded state. Use native controls or implement the expected arrow-key and selected-state behavior for true tablists. If links navigate to separate routes, keep link semantics.
6. Follow the tour with the keyboard, move backward, skip, then replay. The visitor can leave before the last step. Announce the new step or title without repeating the whole page.
7. In the photo and camera flows, inspect the announced resource state after grant, denial, stop and cancel. Use a polite status announcement for routine feedback. Keep actionable errors and current state visible after a toast disappears.

## Contrast, scale and motion

- Normal text and secondary labels need at least 4.5:1 contrast against the actual surface. Large text may use 3:1. Aim for at least 3:1 for informative graphical indicators, field boundaries needed to identify controls and the focus indicator against adjacent surfaces. A subtle decorative divider may use a lighter token.
- Test white button text against the accent, hover and active fills. Check protected, warning and error foregrounds on their respective tinted surfaces. Repeat the text checks on the lavender hero and raised panels. Use the token pairs as inputs and retain computed values with verification evidence.
- The prototype's focus style specifies a 3 px outline with a 3 px offset. Check clipping at card, panel, dialog and sticky-header edges. A focus ring must remain visible independently of hover.
- Interactive utility controls and main actions target at least 44 × 44 CSS px. Inline prose links can use their natural line box with spacing from adjacent actions. Maintain a visible label or accessible name for every icon control.
- Review at 200% text scale or browser zoom. At 320 CSS px, long IDs, error messages, totals, consent choices and destructive confirmation text should remain visible with vertical scrolling. Verify document width separately from a deliberately labelled, keyboard-scrollable data region.
- With reduced motion enabled, remove decorative transitions and smooth scrolling. Status and loading state need text with or without animation. A reviewer may advance the educational reveal deliberately, pause, stop or leave it.

## Evidence protocol

| Review | How to obtain evidence | Record |
|---|---|---|
| Reflow | Open each major shell at 320, 360, 390, 768, 1024, 1440 and 1920 CSS px. Compare document scroll width and viewport width. Inspect the longest label and action row visually. | Width, route, state, overflow and any local scroll region. Capture representative mobile, tablet and desktop PNGs. |
| Visual and state coverage | Capture home, product detail, checkout, account photo, Security Center, camera, scenario/impact and admin in mobile and desktop views. Add permission denial, error and tablet views. | Real file paths and what each image demonstrates. |
| Keyboard | Use the real keys for skip, opening/dismissing a menu and dialog, backward navigation, focus return, tour controls and at least one form. Observe the active element before and after each action. | Browser, viewport, sequence, expected and actual target. |
| Text scale | Enlarge text or use browser zoom. Revisit compact navigation, checkout totals, photo choices, evidence and admin controls. | Scaling method and resulting viewport, any clipping, inaccessible action or layout defect. |
| Motion and contrast | Enable reduced motion and inspect computed styles. Calculate token-pair ratios from final colors and inspect focus visibility against rendered backgrounds. | Actual mode, motion property and measured ratio. |
| Accessibility boundaries | Inspect names, labels, heading order, source text, alt text and status regions. | Identify the scope of testing. A keyboard/script inspection alone establishes no screen-reader compatibility or WCAG certification. |
