# Interaction and state specifications

The Design states disclosure is a review tool below each page. It can replace the current content with a loading, failure or applicable boundary example. Return to default restores the page fixture. Operational branches such as a retained receipt, empty bag or cancelled upload are also reachable through normal actions.

| Form or component | Entry / populated | Pending / disabled | Failure and recovery | Success, cancel or destructive outcome |
| --- | --- | --- | --- | --- |
| Global search and collection | Product/category terms; categories, sort, numbered pages | Static loading example; first/last pagination disabled | Zero matches → clear filters. Generic failure → retry. | Search result; Apply commits drawer choices. Escape discards. |
| Product, quantity and bag | Seeded line; non-negative stock | Sold out disables Add; quantity capped per fixture | Empty bag offers shop; error preview retries | Add updates count and status; remove opens confirmation. Cancel preserves line. |
| Checkout | Select saved fixture or create a sample city | Review totals first; loading state represents pending order | Invalid address state identifies the field and corrective fixture. Generic failure allows retry. | Snapshot order values; confirmation and history. A second placement requires new items. |
| Identity | Fixed account selected in place of real credentials | Loading represents provider response | Generic credential response; invalid field; expired session → sign-in | Registration → profile; sign-in → overview. Sign-out confirmation can be cancelled. |
| Profile / photo / addresses | Profile incomplete, optional photo, fixed account, saved/empty address | Preview first; submission needs a separate confirmation | Denied camera offers upload; failed save shows recovery. Expired or forbidden record states suppress details. | Skip or cancel without upload; replace only on confirmation. Delete photo/address requires confirmation. |
| Preferences | Default necessary only; optional functional and analytics independent | Necessary checkbox disabled and selected | Return to settings to revise in-memory choice | Accept All, Reject Optional or Save customize choices. Leaving without saving discards edits. |
| Experiment | Explain purpose and alternative. Continue previews request. | Not requested → sample response; resource may start after a grant | Denied/unsupported/unknown → fallback or retry | Stop or navigate away ends usage. Permission can persist. Receipt needs separate confirmation; deletion confirms; expiry uses an explicit preview. |
| Tour and article | First stop and proposed controls; replay resets | Back disabled on first stop | Skip returns to hub, continue independently | Final stop leads to the order case; browser history supports return. |
| Result and impact | Authored case, observed sample fields and hypothetical effects | Loading; protected records can preview Denied | Generic failure provides retry, denial offers exit | Read remediation and expected retest; original feature remains available. |
| Admin forms | Synthetic record → edit finite choices. Draft product includes title/category/price | Read-only audit rows; no active privileged operation until confirmation | Loading, empty, failure and denied examples; no-match filter clears | Confirm change adds synthetic audit entry. Delete product requires confirmation. Cancel leaves record intact. |
| Dashboard filter and charts | Counts and associated source labels | Change date group; labels remain alongside bars | Empty/failure examples; no assumed measurement | Filter changes visible distribution; read actual category and count as text. |
| Menus / modal / tabs / accordion | Named trigger, current tab, native disclosure | Modal constrains keyboard focus | Escape closes the dialog. Native disclosure toggles by keyboard | Focus returns to opener when it survives. Tablist supports arrows, Home and End. |
| Feedback | Polite live region, textual status and static skeleton | Disabled controls retain their label; no shimmer | Field messages identify corrective action. Error screens omit internal details. | Transient toast supplements persistent state. Reduced motion removes transitions. |

## Data lifecycle

Permission → active use → user confirms one test submission → synthetic receipt → retained → simulated expiry or confirmed deletion. Permission and receipt persist independently in memory. Leaving an experiment stops its illustrative active resource. No action calls a device API. A retained receipt is a fictional artifact even when its *intended* future producer is a server.

| Intended event class | Example | Evidence needed in a real implementation |
| --- | --- | --- |
| Browser interaction and permission observation | Service chosen, permission report | User action or supported observation; unsupported and unknown remain explicit. |
| Client resource | Start or Stop | Actual resource state and cleanup on exit. |
| User-confirmed submission | Approve one test item | Purpose, item, consent version and action. |
| Server request / authorization / storage | Receipt, owner check, deletion | Sanitized request ID, actual server outcome, storage acknowledgment. |
| Control action / simulation / attacker observation | Protected rejection, case evidence | Source, mode, correlation ID, expected versus observed result. |
| Remediation / retest | Expected protected result | Case, build reference and verified test record once implemented. |

The timeline intentionally uses authored times. Redaction is a display rule. It never turns a sample field into a real measurement.
