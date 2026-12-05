# Route foundation

Start the app from the repository root with `npm run dev`. The default local entry is [http://127.0.0.1:3000/](http://127.0.0.1:3000/). The [design prototype](../../design/phase-01/index.html) continues to use hash destinations. Next.js serves pathname routes.

The foundation assigns ten explicit URLs, including the non-sensitive `/style-guide` review page. Unknown paths use the framework's not-found view. The design's `/error` example translates to an error boundary and a safe component specimen. A real exception is unnecessary for reviewing the specimen.

## Access and ownership

| Intended route class | Foundation content | Later data boundary |
| --- | --- | --- |
| Public store and learning | Fixed introductory copy and original local product art. | Serve published records only. Phase 4 implements store operations. Phases 6–8 add education and synthetic case data. |
| Customer-owner | Public visitors can inspect the empty account shell. It exposes no customer fixture, private profile, sign-in or order action. | Check provider-verified identity, specific object ownership and database policy on every private operation. |
| Admin | The public-safe admin shell describes a future restricted destination. | Require server-verified role at entry and per operation, with least privilege and scoped audit records. |
| Run-owner | Case effects, incident reports, evidence and retests remain in the design prototype. | Separate published examples from private runs and validate the run owner before reading evidence. |

## Complete inherited projection

Each row joins to the canonical Phase 1 CSV by exact route. “Later phase” is the inherited implementation phase for the full feature. Phase 3 will expand the frontend shells independently of the later data/service work. The five optional entries require additional scope approval. [Phase 1 route inventory](../phase-01/route-inventory.csv)

| Phase 1 route or review view | Intended access | Phase 2 disposition | Later phase |
| --- | --- | --- | --- |
| `/` | public | Storefront foundation preview | 4 |
| `/shop` | public | Collection shell | 4 |
| `/shop/category/audio` | public | Deferred · Collection | 4 |
| `/shop/category/wearables` | public | Deferred · Collection | 4 |
| `/shop/category/computing` | public | Deferred · Collection | 4 |
| `/shop/category/mobile-accessories` | public | Deferred · Collection | 4 |
| `/products/halo-one` | public | Deferred · Product | 4 |
| `/products/orbit-watch` | public | Deferred · Product | 4 |
| `/products/slate-keys` | public | Deferred · Product | 4 |
| `/products/arc-dock` | public | Deferred · Product | 4 |
| `/products/pebble-speaker` | public | Deferred · Product | 4 |
| `/products/loop-stand` | public | Deferred · Product | 4 |
| `/cart` | public | Cart shell | 4 |
| `/checkout` | customer-owner | Deferred · Checkout | 4 |
| `/checkout/confirmation` | customer-owner | Deferred · Confirmation | 4 |
| `/about` | public | Deferred · Editorial | 3 |
| `/privacy` | public | Privacy information shell | 3 |
| `/cookies` | public | Deferred · Editorial | 3 |
| `/404` | public | Framework not-found boundary | 3 |
| `/error` | public | Framework error boundary | 3 |
| `/auth/sign-in` | public | Deferred · Identity | 4 |
| `/auth/sign-up` | public | Deferred · Identity | 4 |
| `/auth/sign-out` | customer-owner | Deferred · Identity | 4 |
| `/account` | customer-owner | Public-safe account shell | 4 |
| `/account/profile` | customer-owner | Deferred · Account | 4 |
| `/account/photo` | customer-owner | Deferred · Account | 4 |
| `/account/addresses` | customer-owner | Deferred · Account | 4 |
| `/account/orders` | customer-owner | Deferred · Account | 4 |
| `/account/privacy` | customer-owner | Deferred · Account | 4 |
| `/account/orders/SZ-1042` | customer-owner | Deferred · Account | 4 |
| `/security-center` | public | Educational shell | 6 |
| `/security-center/tour` | public | Deferred · Tour | 6 |
| `/security-center/controls/authentication` | public | Deferred · Control | 6 |
| `/security-center/controls/access-control` | public | Deferred · Control | 6 |
| `/security-center/controls/injection` | public | Deferred · Control | 6 |
| `/security-center/controls/browser` | public | Deferred · Control | 6 |
| `/security-center/controls/cookies` | public | Deferred · Control | 6 |
| `/security-center/controls/api` | public | Deferred · Control | 6 |
| `/security-center/controls/uploads` | public | Deferred · Control | 6 |
| `/security-center/controls/checkout` | public | Deferred · Control | 6 |
| `/security-center/controls/logging` | public | Deferred · Control | 6 |
| `/security-center/controls/reference` | public | Deferred · Control | 6 |
| `/privacy-lab` | public | Privacy Lab introduction | 7 |
| `/privacy-lab/camera` | public | Deferred · Experiment | 7 |
| `/privacy-lab/microphone` | public | Deferred · Experiment | 7 |
| `/privacy-lab/location` | public | Deferred · Experiment | 7 |
| `/privacy-lab/notifications` | public | Deferred · Experiment | 7 |
| `/privacy-lab/clipboard` | public | Deferred · Experiment | 7 |
| `/privacy-lab/screen-sharing` | public | Deferred · Experiment | 7 |
| `/privacy-lab/cookies` | public | Deferred · Inspector | 7 |
| `/privacy-lab/permissions` | public | Deferred · Inspector | 7 |
| `/privacy-lab/server-exposure` | public | Deferred · Inspector | 8 |
| `/privacy-lab/timeline` | public | Deferred · Inspector | 7 |
| `/privacy-lab/checklist` | public | Deferred · Inspector | 7 |
| `/attack-lab` | public | Attack Lab introduction | 7 |
| `/attack-lab/injection` | public | Deferred · Scenario category | 7 |
| `/attack-lab/authorization` | public | Deferred · Scenario category | 7 |
| `/attack-lab/authentication` | public | Deferred · Scenario category | 7 |
| `/attack-lab/browser` | public | Deferred · Scenario category | 7 |
| `/attack-lab/configuration` | public | Deferred · Scenario category | 7 |
| `/attack-lab/commerce` | public | Deferred · Scenario category | 7 |
| `/attack-lab/monitoring` | public | Deferred · Scenario category | 7 |
| `/lab/impact` | public | Deferred · Impact hub | 8 |
| `/attack-lab/scenarios/idor` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-idor` | run-owner | Deferred · Result | 8 |
| `/lab/impact/idor` | run-owner | Deferred · Impact | 8 |
| `/lab/report/idor` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/idor` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/idor` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/sql-injection` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-sql-injection` | run-owner | Deferred · Result | 8 |
| `/lab/impact/sql-injection` | run-owner | Deferred · Impact | 8 |
| `/lab/report/sql-injection` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/sql-injection` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/sql-injection` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/stored-xss` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-stored-xss` | run-owner | Deferred · Result | 8 |
| `/lab/impact/stored-xss` | run-owner | Deferred · Impact | 8 |
| `/lab/report/stored-xss` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/stored-xss` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/stored-xss` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/reflected-xss` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-reflected-xss` | run-owner | Deferred · Result | 8 |
| `/lab/impact/reflected-xss` | run-owner | Deferred · Impact | 8 |
| `/lab/report/reflected-xss` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/reflected-xss` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/reflected-xss` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/csrf` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-csrf` | run-owner | Deferred · Result | 8 |
| `/lab/impact/csrf` | run-owner | Deferred · Impact | 8 |
| `/lab/report/csrf` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/csrf` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/csrf` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/brute-force` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-brute-force` | run-owner | Deferred · Result | 8 |
| `/lab/impact/brute-force` | run-owner | Deferred · Impact | 8 |
| `/lab/report/brute-force` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/brute-force` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/brute-force` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/session-configuration` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-session-configuration` | run-owner | Deferred · Result | 8 |
| `/lab/impact/session-configuration` | run-owner | Deferred · Impact | 8 |
| `/lab/report/session-configuration` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/session-configuration` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/session-configuration` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/function-authorization` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-function-authorization` | run-owner | Deferred · Result | 8 |
| `/lab/impact/function-authorization` | run-owner | Deferred · Impact | 8 |
| `/lab/report/function-authorization` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/function-authorization` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/function-authorization` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/unsafe-upload` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-unsafe-upload` | run-owner | Deferred · Result | 8 |
| `/lab/impact/unsafe-upload` | run-owner | Deferred · Impact | 8 |
| `/lab/report/unsafe-upload` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/unsafe-upload` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/unsafe-upload` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/price-manipulation` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-price-manipulation` | run-owner | Deferred · Result | 8 |
| `/lab/impact/price-manipulation` | run-owner | Deferred · Impact | 8 |
| `/lab/report/price-manipulation` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/price-manipulation` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/price-manipulation` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/coupon-reuse` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-coupon-reuse` | run-owner | Deferred · Result | 8 |
| `/lab/impact/coupon-reuse` | run-owner | Deferred · Impact | 8 |
| `/lab/report/coupon-reuse` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/coupon-reuse` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/coupon-reuse` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/debug-exposure` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-debug-exposure` | run-owner | Deferred · Result | 8 |
| `/lab/impact/debug-exposure` | run-owner | Deferred · Impact | 8 |
| `/lab/report/debug-exposure` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/debug-exposure` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/debug-exposure` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/api-boundary` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-api-boundary` | run-owner | Deferred · Result | 8 |
| `/lab/impact/api-boundary` | run-owner | Deferred · Impact | 8 |
| `/lab/report/api-boundary` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/api-boundary` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/api-boundary` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/permission-exposure` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-permission-exposure` | run-owner | Deferred · Result | 8 |
| `/lab/impact/permission-exposure` | run-owner | Deferred · Impact | 8 |
| `/lab/report/permission-exposure` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/permission-exposure` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/permission-exposure` | run-owner | Deferred · Retest | 8 |
| `/attack-lab/scenarios/logging-gap` | public | Deferred · Scenario | 7 |
| `/lab/results/demo-logging-gap` | run-owner | Deferred · Result | 8 |
| `/lab/impact/logging-gap` | run-owner | Deferred · Impact | 8 |
| `/lab/report/logging-gap` | run-owner | Deferred · Report | 8 |
| `/lab/remediation/logging-gap` | run-owner | Deferred · Remediation | 8 |
| `/lab/retest/logging-gap` | run-owner | Deferred · Retest | 8 |
| `/admin` | admin | Public-safe administration shell | 9 |
| `/admin/products` | admin | Deferred · Administration | 9 |
| `/admin/categories` | admin | Deferred · Administration | 9 |
| `/admin/inventory` | admin | Deferred · Administration | 9 |
| `/admin/orders` | admin | Deferred · Administration | 9 |
| `/admin/users` | admin | Deferred · Administration | 9 |
| `/admin/security-events` | admin | Deferred · Administration | 9 |
| `/admin/analytics` | admin | Deferred · Administration | 9 |
| `/admin/privacy-analytics` | admin | Deferred · Administration | 9 |
| `/admin/remediation` | admin | Deferred · Administration | 9 |
| `/admin/scenarios` | admin | Deferred · Administration | 9 |
| `/admin/audit-log` | admin | Deferred · Administration | 9 |
| `/gallery` | public | Design prototype only | 1 |
| `/style-guide` | public | Public, non-sensitive component reference | 1 |
| `/account/learning` | customer-owner | Optional / deferred | 9 |
| `/admin/learning` | admin | Optional / deferred | 9 |
| `/products/[slug]#reviews` | public | Optional / deferred | 4 |
| `/auth/recover` | public | Optional / deferred | 4 |
| `/auth/verify` | public | Optional / deferred | 4 |

