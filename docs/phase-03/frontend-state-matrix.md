# Frontend state matrix

| Surface | Normal and alternate states | Recovery / lifetime |
| --- | --- | --- |
| Collections | Results, empty, filters applied, query preserved, last page | Reset filters, use Previous or browse a category |
| Products | Available, low stock, sold out, invalid quantity, finish detail, image failure | Correct quantity, view bag, fallback artwork or related products |
| Bag | Empty, populated, min/max quantity, pending removal | Cancel removal, confirm, or browse. Reload clears the preview. |
| Checkout | Empty bag, sample address, fictional custom values, field errors, mock review, confirmation, expired preview receipt | Cancel to bag, edit fictional values, or browse sample history |
| Identity | Default, select synthetic credential, shown/hidden example password, invalid, loading example, expired, backend unavailable | Switch preview state or leave form. No session is created. |
| Account | Incomplete profile, sample order and empty history, sample address and deletion, photo choice, skipped, denied, preview, approved, deleted | Cancel, reselect or leave. No file chooser, camera or upload is used. |
| Privacy | Not requested, granted, denied, unsupported, unknown, active, stopped, no receipt, fictional receipt, retained, deletion | User initiates each transition. Stop and Delete affect separate state axes. Cancel resets the example. |
| Education | Tour boundary steps, skipped, filtered/no cases, planned control, illustrative result, hypothetical impact, expected retest | Back, next, Escape, clear filter, related control or original feature |
| Administration | Populated, filtered, empty, loading specimen, error specimen, details, first/last page | Clear filters, choose populated, retry example or dismiss dialog |
| System | Genuine not-found, route loading fallback, error boundary, selected error specimen | Return home, reset the boundary when retry is available |

Actions use semantic buttons. Navigation uses links. The live regions announce result counts, fixture-cart updates and selected feedback. Dialogs use the browser top layer and restore focus to the opener.
