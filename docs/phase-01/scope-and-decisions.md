# Phase 1 scope and decisions

The workspace initially contained only .git. Git reported an unborn main branch and a missing origin/main reference. The master file was available in Downloads and was copied byte-for-byte into the repository. The owner supplied the phase instructions in chat. Its local Markdown copy omits the unrelated drag-and-drop help at the end of the message.

| Decision | Rationale | Revisit |
| --- | --- | --- |
| Light surfaces for store, labs, dashboard and footer | Explicit owner direction supersedes blueprint §2.1–2.2's optional charcoal treatment. | Owner design sign-off |
| Six fictional products, INR, round rupee display | Enough fixtures to exercise four categories, sorting, pagination, stock limits and a sold-out state. 5% illustrative tax and ₹99 delivery below ₹3,000 are fixture arithmetic. | Phase 4 catalogue, pricing and delivery policy |
| One seeded bag line, one owned order template | Lets direct gallery links show checkout and order detail immediately. A mock purchase replaces the exemplar in memory. | Phase 4 transactional models |
| No free-text identity fields, real addresses or file pickers | Use read-only identity and finite sample choices for all identity, role, address, media and payment designs. Text search accepts product/event terms in memory. | Phase 4 auth/provider review |
| Direct hash links and group disclosures | A downloaded folder works offline without a build or server. Production routes are the paths after the hash. | Phase 2 layouts |
| Public authored case examples, run-owner for private result records later | Designers can review all variants in the gallery. Ownership and admin access require trusted server checks later. | Phases 4, 5, 7–9 |
| Camera reveal uses explicit clock advance | A reviewer can inspect the two-minute stage immediately; the camera never opens. Receipt lifecycle and 10-minute expiry are explicit preview choices. | Phase 7 measured active time and retention approval |
| Owner and legal content visibly pending | Creator details, portrait, links, policy wording, retention, names and rights require owner input. | Before replacing assets or collecting data |

## Release boundaries

The fifteen §11.3 cases are design candidates. The broader §11.2 lists are taxonomy context. The first production set needs later threat-model and content review. Optional reviews, customer/admin learning progress, recovery and verification are listed as deferred rows in the inventory. MFA, marketing cookies, real commerce, additional enhancements and a SOC are outside this approval. Recovery and verification depend on provider selection.

The approved sequence remains planning/design → foundation → frontend → commerce backend → secure controls → Security Center → privacy and simulations → impact/evidence → administration and analytics → QA/documentation/deployment. This package stops at the first handoff. See [the preserved blueprint](../../SecZero_Complete_Project_Blueprint.md).
