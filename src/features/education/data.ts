export type SecurityControl = {
  slug: string;
  title: string;
  feature: string;
  action: string;
  risk: string;
  control: string;
  plain: string;
  layer: string;
  verify: string;
  scenario: string;
  fix: string;
  reading: string;
};
export type Scenario = {
  id: string;
  slug: string;
  title: string;
  group: string;
  level: string;
  feature: string;
  back: string;
  control: string;
  weakness: string;
  precondition: string;
  cia: string;
  observed: string;
  hypothetical: string;
  evidence: string[][];
  detect: string;
  fix: string;
  protected: string;
};
export const groups: Record<string, string> = {
  injection: "Injection & input handling",
  authorization: "Authorization & API",
  authentication: "Authentication & sessions",
  browser: "Browser, client & privacy",
  configuration: "Server & configuration",
  commerce: "E-commerce & business logic",
  monitoring: "Availability & monitoring",
};
export const controls: SecurityControl[] = [
  {
    slug: "authentication",
    title: "Authentication & sessions",
    feature: "Sign-in and sign-out",
    action:
      "Establish a customer session, renew it, then end access when the customer signs out.",
    risk: "Repeated guesses can take over an account. A session that outlives sign-out can keep old access open.",
    control:
      "Provider-managed credentials, bounded sign-in attempts and session invalidation.",
    plain:
      "The sign-in service checks the credential. A short-lived session then identifies the customer to the application.",
    layer: "Authentication provider and server",
    verify:
      "Compare the two fictional sign-in histories. Check the pause in the protected case and its generic response.",
    scenario: "brute-force",
    fix: "Use the provider’s supported session lifecycle and apply a limit to sensitive operations.",
    reading:
      "Continue with Cookie security for the browser’s part in a session.",
  },
  {
    slug: "access-control",
    title: "Access control",
    feature: "Customer order history",
    action:
      "Return an order summary only to the customer who owns it or a separately authorized administrator.",
    risk: "An authenticated customer could see a different customer’s purchase history.",
    control:
      "An ownership check on every protected read, with a database policy as a second boundary.",
    plain:
      "The application first identifies the signed-in customer. It then checks whether this specific order belongs to that customer.",
    layer: "Server and database",
    verify:
      "Compare Demo Customer A’s own-order case with the fictional cross-owner case. Only the first should show a summary.",
    scenario: "idor",
    fix: "Scope order reads to the authenticated owner. Return a generic unavailable response on denial.",
    reading:
      "Continue with API security for authorization of individual actions.",
  },
  {
    slug: "injection",
    title: "Input handling & injection prevention",
    feature: "Product search",
    action:
      "Find public catalogue entries that match the customer’s search term.",
    risk: "The meaning of a lookup could change if a search term becomes part of a database instruction.",
    control:
      "A fixed query shape, bound values, validated filters and a public-catalogue scope.",
    plain:
      "Product search has a defined question to ask the catalogue. Your words fill in the search box in that question.",
    layer: "Server query builder and database",
    verify:
      "Read the two search result fixtures. The protected example returns only eligible products.",
    scenario: "sql-injection",
    fix: "Bind search terms as data and map sort options to a small set of known fields.",
    reading:
      "Continue with Browser security for displaying search terms safely.",
  },
  {
    slug: "browser",
    title: "Browser security & XSS",
    feature: "Search result headings",
    action:
      "Display visitor text within a search heading or an educational review fixture.",
    risk: "An unsafe rendering path can let visitor text change the meaning of the page.",
    control:
      "Context-aware output encoding, text rendering and a restrictive content security policy.",
    plain:
      "A search heading has room for text. The view keeps that text in its assigned place, even when it contains punctuation.",
    layer: "Frontend rendering and response headers",
    verify:
      "Compare the illustrated heading states. In the protected example, visitor text occupies one ordinary text field.",
    scenario: "reflected-xss",
    fix: "Use the framework’s text rendering path and review each destination for untrusted input.",
    reading:
      "Continue with Input handling for the same search term before it reaches the page.",
  },
  {
    slug: "cookies",
    title: "Cookie security",
    feature: "Session cookie inspector",
    action:
      "Keep track of the signed-in session and show safe metadata about the planned cookie.",
    risk: "An overly broad session cookie can reach contexts outside its intended scope.",
    control:
      "Appropriate Secure, HttpOnly and SameSite settings, narrow scope, rotation and expiry.",
    plain:
      "The browser uses the cookie’s rules to decide when it travels with a request. The inspector shows a redacted example.",
    layer: "Authentication integration, server and browser",
    verify:
      "Read the two policy cards. A field unavailable to the page stays marked unknown.",
    scenario: "session-configuration",
    fix: "Review the provider configuration in its deployment context and verify observable attributes server-side.",
    reading:
      "Open the Cookie Inspector for cookie scope, expiry and visibility.",
  },
  {
    slug: "api",
    title: "API security",
    feature: "Account summary",
    action:
      "Return the smallest set of fields needed to display the current customer’s summary.",
    risk: "A broad response can expose fields the caller has no reason to see. Unbounded demand can exhaust a shared service.",
    control:
      "Authenticate the caller, authorize the action, select permitted fields and limit requests.",
    plain:
      "Each operation has a defined audience and a defined set of fields it can return.",
    layer: "Server handlers and database policies",
    verify:
      "Compare the two synthetic responses and their request-budget labels. Check the protected field list.",
    scenario: "api-boundary",
    fix: "Define response schemas by role and operation, enforce bounded demand and redact error details.",
    reading:
      "Continue with Access control for ownership of individual records.",
  },
  {
    slug: "uploads",
    title: "File upload security",
    feature: "Optional profile photo",
    action:
      "Accept a supported image after the customer reviews it and confirms submission.",
    risk: "An unsuitable file could enter storage or a private image could become visible to others.",
    control:
      "Server-side type, content and size validation with restricted storage and owner-authorized reads.",
    plain:
      "A photo preview helps the customer choose an image. The service must make its own decision before it stores the file.",
    layer: "Server validation and private storage",
    verify:
      "Read the file-metadata fixture. The protected outcome rejects a content mismatch before storage.",
    scenario: "unsafe-upload",
    fix: "Validate actual contents and size, assign a server-generated name and provide an owner-only deletion path.",
    reading:
      "Open the Camera Experiment to compare a local preview with an explicitly confirmed submission.",
  },
  {
    slug: "checkout",
    title: "Checkout & business logic",
    feature: "Mock order review",
    action:
      "Calculate a final price for a known product and quantity before recording the mock order.",
    risk: "An order could record the wrong amount if the service accepts an unverified display total.",
    control:
      "Trusted catalogue prices and server-side calculation of discounts, delivery, tax and total.",
    plain:
      "The customer selects items. The order service prices those items again when it prepares the final review.",
    layer: "Server and database transaction",
    verify:
      "Compare the displayed and authoritative amounts in the fictional checkout discrepancy. Review the protected quote.",
    scenario: "price-manipulation",
    fix: "Generate a fresh quote and ask for a new review when it differs from the previous one.",
    reading:
      "Explore Coupon reuse for the transaction rules behind a one-time discount.",
  },
  {
    slug: "logging",
    title: "Logging & monitoring",
    feature: "Security event review",
    action:
      "Connect an authorization decision to a redacted event and an actionable review item.",
    risk: "A missing source or correlation field can hide a denial from the person reviewing an incident.",
    control:
      "Typed events with explicit provenance, restricted access, redaction and a monitored delivery path.",
    plain:
      "A useful event tells the reviewer what made the decision and which request it belongs to. It leaves private contents out.",
    layer: "Server event writer and restricted administrative reader",
    verify:
      "Follow the fictional event from decision to review. Check the missing signal in the first case and linked signal in the retest.",
    scenario: "logging-gap",
    fix: "Pair event definitions with expected delivery checks, an owner and a retention period.",
    reading:
      "Open the Server Exposure Inspector for a sample redacted request record.",
  },
  {
    slug: "reference",
    title: "Security controls reference",
    feature: "Control catalogue",
    action:
      "Connect each feature to an implementation layer, an expected outcome and a verification record.",
    risk: "An intended protection can be mistaken for a tested production guarantee.",
    control:
      "Track design intent, implementation and verification as separate milestones.",
    plain:
      "A proposed control describes a design. Verification later needs a specific test, a build and an observed result.",
    layer: "Design inventory, future implementation records and test evidence",
    verify:
      "Inspect a case and its expected retest. All current fixture outcomes belong to the design preview.",
    scenario: "debug-exposure",
    fix: "Record the implementation owner, version, test scope and date before claiming a control was verified.",
    reading:
      "Follow Logging & monitoring for provenance and limits of individual evidence records.",
  },
];
export const scenarios: Scenario[] = [
  {
    id: "SZ-01",
    slug: "idor",
    title: "IDOR / BOLA on orders",
    group: "authorization",
    level: "Introductory",
    feature: "Order history",
    back: "/account/orders",
    control: "access-control",
    weakness:
      "The order lookup checks sign-in but omits the ownership decision.",
    precondition:
      "The fixture has two demo customers. Order B-204 belongs to Demo Customer B.",
    cia: "Confidentiality",
    observed:
      "Demo Customer A’s fictional order panel shows B-204, a single audio item owned by Demo Customer B.",
    hypothetical:
      "A customer could learn what another customer bought or where a purchase was due to arrive.",
    evidence: [
      ["Viewing identity", "Demo Customer A"],
      ["Order owner", "Demo Customer B"],
      ["Fixture disclosure", "B-204 · one audio item"],
      ["Delivery fields", "[REDACTED]"],
    ],
    detect:
      "Compare the authenticated owner reference with the record owner in a redacted authorization event.",
    fix: "Scope the lookup to the authenticated owner and enforce the same ownership rule in the database.",
    protected:
      "A sees an unavailable-order message for B-204. The fixture records a denial with zero returned order rows.",
  },
  {
    id: "SZ-02",
    slug: "sql-injection",
    title: "SQL injection in search",
    group: "injection",
    level: "Intermediate",
    feature: "Product search",
    back: "/shop",
    control: "injection",
    weakness:
      "The design case lets a search value alter the scope of the catalogue lookup.",
    precondition:
      "The sample catalogue contains public items and one unpublished item.",
    cia: "Confidentiality",
    observed:
      "The illustrated search list includes an unpublished product outside the intended selection.",
    hypothetical:
      "Unreleased catalogue information could appear in a public search.",
    evidence: [
      ["Expected scope", "Published products"],
      ["Unexpected row", "Draft item D-17"],
      ["Source", "Prewritten result list"],
    ],
    detect:
      "Compare result visibility with the publication rules for each row.",
    fix: "Bind the term as a query value and enforce publication scope independently of the search filter.",
    protected:
      "The sample list contains only matching, published products. Draft item D-17 is absent.",
  },
  {
    id: "SZ-03",
    slug: "stored-xss",
    title: "Stored XSS in review text",
    group: "injection",
    level: "Intermediate",
    feature: "Optional product review concept",
    back: "/shop",
    control: "browser",
    weakness:
      "A stored customer comment is given control over part of the review layout.",
    precondition:
      "One fictional review is shown in an optional lab-only review design.",
    cia: "Integrity",
    observed:
      "The illustration shows an untrusted review altering the label on its surrounding panel.",
    hypothetical:
      "A reader could mistake untrusted content for product or store instructions.",
    evidence: [
      ["Field", "Review body"],
      ["Observed layout", "Panel label changed"],
      ["Review status", "Optional design fixture"],
    ],
    detect:
      "Review the rendering destination of stored text and compare it with the intended content boundary.",
    fix: "Render the comment as plain text in its own element and keep markup ownership with the template.",
    protected:
      "The comment stays in the review body. The surrounding panel keeps its original label.",
  },
  {
    id: "SZ-04",
    slug: "reflected-xss",
    title: "Reflected XSS in search",
    group: "injection",
    level: "Introductory",
    feature: "Search result heading",
    back: "/shop",
    control: "browser",
    weakness:
      "The search heading renders a visitor-supplied value in a context intended for page structure.",
    precondition:
      "A fictional search term appears above a public results list.",
    cia: "Integrity",
    observed:
      "A static comparison shows the search text changing the shape of the heading.",
    hypothetical:
      "A visitor could be shown misleading interface elements on a page that appears to belong to the store.",
    evidence: [
      ["Field", "Search heading"],
      ["Lifetime", "Current view only"],
      ["Comparison", "Heading structure changed"],
    ],
    detect:
      "Inspect the intended text boundary and compare heading structure across the two fixture cards.",
    fix: "Insert the term through the framework’s normal text rendering path with context-appropriate encoding.",
    protected:
      "The original heading remains intact and the term appears as literal text.",
  },
  {
    id: "SZ-05",
    slug: "csrf",
    title: "CSRF on saved preferences",
    group: "browser",
    level: "Intermediate",
    feature: "Account preferences",
    back: "/account/privacy",
    control: "cookies",
    weakness:
      "A state change treats existing session context as sufficient evidence of user intent.",
    precondition:
      "A synthetic signed-in account starts with optional preferences off.",
    cia: "Integrity",
    observed:
      "The fixture shows an optional preference changing without an associated approved action.",
    hypothetical:
      "A customer’s saved settings could change without their knowledge.",
    evidence: [
      ["Setting", "Optional preferences"],
      ["Prior selection", "Off"],
      ["Intent record", "Missing in fixture"],
    ],
    detect:
      "Check for a validated request origin and the applicable anti-CSRF decision in the action record.",
    fix: "Apply the appropriate CSRF protection for the chosen session design and require explicit preference submission.",
    protected:
      "The unapproved change is rejected. The saved preference stays off.",
  },
  {
    id: "SZ-06",
    slug: "brute-force",
    title: "Repeated sign-in attempts",
    group: "authentication",
    level: "Introductory",
    feature: "Customer sign-in",
    back: "/auth/sign-in",
    control: "authentication",
    weakness: "Repeated failures receive no pause or abuse-control decision.",
    precondition:
      "A prewritten history contains a short group of failed demo sign-ins.",
    cia: "Confidentiality, availability",
    observed:
      "Every fictional attempt receives another immediate opportunity. The fixture contains no successful sign-in.",
    hypothetical:
      "Unbounded guesses could increase account takeover risk or consume sign-in capacity.",
    evidence: [
      ["Fixture series", "Fixed failed-attempt history"],
      ["Pause decision", "Absent"],
      ["Credential values", "[REDACTED]"],
    ],
    detect:
      "Aggregate bounded failure counts and look for a missing rate decision without revealing account existence.",
    fix: "Add a proportionate server-side attempt limit, a recovery interval and a generic response.",
    protected:
      "The protected timeline includes a temporary pause and a later retry opportunity with the same generic wording.",
  },
  {
    id: "SZ-07",
    slug: "session-configuration",
    title: "Session cookie configuration",
    group: "authentication",
    level: "Intermediate",
    feature: "Cookie inspector",
    back: "/privacy-lab/cookies",
    control: "cookies",
    weakness:
      "A sample session policy has a broader delivery scope and lifetime than the account flow needs.",
    precondition:
      "Two fictional policy cards describe one necessary session cookie.",
    cia: "Confidentiality",
    observed:
      "The example policy includes unnecessary destinations and lacks an explicit session end rule.",
    hypothetical:
      "A session identifier could be available in more contexts or for longer than intended.",
    evidence: [
      ["Cookie name", "demo_session"],
      ["Value", "[REDACTED]"],
      ["Page visibility of HttpOnly", "Unknown"],
      ["Scope comparison", "Broad in fixture"],
    ],
    detect:
      "Review server-provided policy metadata with the authentication provider’s intended scope and expiry.",
    fix: "Narrow applicable scope, configure secure attributes, and define rotation and sign-out invalidation.",
    protected:
      "The policy card has the intended scope and expiry. The sign-out case ends access and the token stays redacted.",
  },
  {
    id: "SZ-08",
    slug: "function-authorization",
    title: "Admin action authorization",
    group: "authorization",
    level: "Introductory",
    feature: "Restricted stock adjustments",
    back: "/account",
    control: "access-control",
    weakness:
      "A privileged inventory action is missing a trusted role decision.",
    precondition:
      "A fictional customer actor and a reserved stock adjustment appear in the same case.",
    cia: "Integrity",
    observed:
      "The synthetic record attributes a stock change to an actor with the customer role.",
    hypothetical:
      "A customer could alter inventory or other records reserved for store staff.",
    evidence: [
      ["Actor role", "Customer"],
      ["Required role", "Inventory administrator"],
      ["Fixture outcome", "Adjustment accepted"],
    ],
    detect:
      "Compare the trusted role with the required permission on the privileged-action audit record.",
    fix: "Check trusted role claims server-side for each privileged operation and audit allowed administrative changes.",
    protected:
      "The role check denies the adjustment before the inventory write. The fixture stock count stays the same.",
  },
  {
    id: "SZ-09",
    slug: "unsafe-upload",
    title: "Unsafe profile upload",
    group: "injection",
    level: "Intermediate",
    feature: "Profile photo review",
    back: "/account/profile",
    control: "uploads",
    weakness:
      "A photo acceptance rule trusts a declared file type without validating the content.",
    precondition:
      "The case contains a metadata card with a mismatched image declaration and content classification.",
    cia: "Integrity, availability",
    observed:
      "The fictional acceptance record marks the mismatched object ready for storage.",
    hypothetical:
      "Unexpected content could reach storage or downstream image processing.",
    evidence: [
      ["Declared class", "Profile image"],
      ["Content classification", "Mismatch"],
      ["File bytes", "No file included"],
    ],
    detect:
      "Compare declared type, validated type, size limit and the storage decision in a redacted event.",
    fix: "Validate content and size on the server before writing to private storage.",
    protected:
      "The mismatched fixture receives an unsupported-image message. No object is created in the protected case.",
  },
  {
    id: "SZ-10",
    slug: "price-manipulation",
    title: "Checkout price manipulation",
    group: "commerce",
    level: "Introductory",
    feature: "Mock checkout",
    back: "/checkout",
    control: "checkout",
    weakness:
      "A checkout decision accepts a display subtotal without re-pricing the basket.",
    precondition:
      "One fictional lab item has a catalogue subtotal of ₹2,400 and a stale display subtotal of ₹240.",
    cia: "Integrity",
    observed:
      "The fixture receipt records ₹240 for the item. The fictional catalogue lists ₹2,400 for the same quantity.",
    hypothetical:
      "In a real shop, incorrect order totals could produce losses or disputes.",
    evidence: [
      ["Mock quantity", "1 lab item"],
      ["Catalogue subtotal", "₹2,400"],
      ["Recorded subtotal", "₹240"],
      ["Fictional discrepancy", "₹2,160"],
    ],
    detect:
      "Compare the authoritative catalogue snapshot and the stored line-item amount at order creation.",
    fix: "Re-price known items and eligible discounts on the server. Present the corrected total for review before recording an order.",
    protected:
      "The sample order pauses for review at ₹2,400. The ₹240 subtotal cannot produce a mock confirmation.",
  },
  {
    id: "SZ-11",
    slug: "coupon-reuse",
    title: "Single-use coupon reuse",
    group: "commerce",
    level: "Intermediate",
    feature: "Mock order discounts",
    back: "/checkout",
    control: "checkout",
    weakness:
      "The discount decision and the redemption record can disagree about whether a coupon is available.",
    precondition:
      "A one-time fictional offer already has a completed redemption for this demo account.",
    cia: "Integrity",
    observed: "A second mock order receives the same single-use discount.",
    hypothetical:
      "A promotion could grant more credit than the store intended.",
    evidence: [
      ["Offer rule", "One redemption"],
      ["Prior fixture receipt", "Redeemed"],
      ["New fixture decision", "Discount applied again"],
    ],
    detect:
      "Match discounts to unique redemption records for the account and promotion.",
    fix: "Enforce the uniqueness rule and record redemption in the same transaction as the order.",
    protected:
      "The second checkout shows that the offer has been used and asks for review of the undiscounted total.",
  },
  {
    id: "SZ-12",
    slug: "debug-exposure",
    title: "Debug information exposure",
    group: "configuration",
    level: "Introductory",
    feature: "Store error page",
    back: "/404",
    control: "reference",
    weakness:
      "The public failure view includes information intended for maintainers.",
    precondition:
      "A synthetic error card contains a generic reference and a redacted internal-detail field.",
    cia: "Confidentiality",
    observed:
      "A public error illustration includes an internal-detail section outside the intended audience.",
    hypothetical:
      "Implementation details could become visible to ordinary visitors.",
    evidence: [
      ["Reference", "ERR-DEMO-12"],
      ["Internal detail", "[REDACTED]"],
      ["Audience", "Public error view"],
    ],
    detect:
      "Review public error responses for internal-only field names and correlate a safe support reference.",
    fix: "Map failures to generic public messages and retain minimal diagnostic detail in a restricted log.",
    protected:
      "The public card offers a safe reference and recovery link. The internal-detail section is absent.",
  },
  {
    id: "SZ-13",
    slug: "api-boundary",
    title: "API authorization & request limits",
    group: "authorization",
    level: "Intermediate",
    feature: "Account summary",
    back: "/account",
    control: "api",
    weakness:
      "A broad account response includes a restricted field and has no request-budget decision.",
    precondition:
      "A demo customer needs only their own display name and order count.",
    cia: "Confidentiality, availability",
    observed:
      "The fixture includes the name of an unnecessary internal field and leaves the request budget undefined.",
    hypothetical:
      "Internal information could leak and expensive operations could crowd out ordinary use.",
    evidence: [
      ["Allowed fields", "Display name, order count"],
      ["Extra field", "Staff note · [REDACTED]"],
      ["Budget decision", "Missing"],
    ],
    detect:
      "Compare response fields with the role-specific schema and review the per-operation budget outcome.",
    fix: "Authorize the operation and record scope, select permitted fields explicitly and enforce a bounded request budget.",
    protected:
      "Only two customer fields remain. The separate over-budget fixture receives a temporary limit response.",
  },
  {
    id: "SZ-14",
    slug: "permission-exposure",
    title: "Permission & data exposure",
    group: "browser",
    level: "Introductory",
    feature: "Camera privacy experiment",
    back: "/privacy-lab/camera",
    control: "reference",
    weakness:
      "A fictional capture design treats permission to preview as consent to submit an image.",
    precondition:
      "The visitor selected a camera preview. The sample contains no separate approval for transfer.",
    cia: "Confidentiality",
    observed:
      "The illustrated receipt lists one sample image despite an empty submission-confirmation field. The image is a drawing.",
    hypothetical:
      "An application with this design could retain media beyond the purpose a visitor selected.",
    evidence: [
      ["Illustrated permission", "Granted"],
      ["Illustrated resource", "Stopped"],
      ["Submission approval", "Absent"],
      ["Fixture receipt", "ILLUSTRATION-14 · fictional"],
    ],
    detect:
      "Correlate each receipt with a deliberate submission action and a disclosed retention decision.",
    fix: "Separate preview from submission. Require confirmation for a specific sample and show expiry and deletion.",
    protected:
      "Stopping the preview leaves the receipt empty. The separate confirmed-submission case shows a fictional receipt and deletion option.",
  },
  {
    id: "SZ-15",
    slug: "logging-gap",
    title: "Logging & alerting failure",
    group: "monitoring",
    level: "Intermediate",
    feature: "Security event review",
    back: "/security-center",
    control: "logging",
    weakness:
      "A denied access event loses its correlation reference before it reaches the reviewer.",
    precondition:
      "A fictional policy denial and a separately illustrated review queue have known expected records.",
    cia: "Integrity, availability",
    observed:
      "The denial exists in the fixture decision list, but its review item never appears.",
    hypothetical:
      "A reviewer could miss repeated denials or lose time reconstructing an incident.",
    evidence: [
      ["Decision fixture", "Denied"],
      ["Correlation reference", "Missing"],
      ["Review queue", "Expected item absent"],
    ],
    detect:
      "Reconcile expected decisions against delivered events and monitor gaps in the event path.",
    fix: "Preserve event IDs and source labels, check delivery and route missing-event alerts to a named owner.",
    protected:
      "The protected fixture links the denial to exactly one redacted review item with the same correlation reference.",
  },
];
