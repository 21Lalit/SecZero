# SECZERO — Complete Project Vision & Technical Blueprint

**Document purpose:** Master project specification for the complete SecZero platform. This is the source-of-truth concept document to share with Codex before requesting phase-specific implementation instructions.

**Project name:** SecZero  
**Tagline:** Shop. Secure. Explore.  
**Project type:** Full-stack e-commerce application + personal cybersecurity portfolio + interactive web-security and privacy learning platform  
**Store category:** Electronics and gadgets  
**Visual direction:** Premium, modern, minimal, technology-oriented  
**Development approach:** Ten sequential phases  
**Cost objective:** Use free and open-source software and provider free tiers; do not introduce paid dependencies without explicit approval.

---

## 1. Executive Summary

SecZero is a realistic electronics e-commerce website with an integrated cybersecurity learning and demonstration environment. It should look and function like a polished online store first, while allowing visitors to investigate the security mechanisms behind its features.

The project combines four connected experiences:

1. **Explore — E-commerce:** Browse electronics, create an account, complete a profile, search products, use a cart, place mock orders and view order history.
2. **Understand — Security Center:** Learn which security controls protect each website feature, why those controls are needed and how they are implemented.
3. **Experience — Privacy & Attack Lab:** Interact with browser features such as camera, microphone and location only when choosing a feature that requires them. Run controlled attack simulations using synthetic data.
4. **Investigate — Impact Explorer:** Examine what happened in a simulation, what data was actually available or transmitted, what a compromised application might expose, what the consequences could be and how to remediate the issue.

The goal is not to build a collection of disconnected vulnerability pages. It is to make the shopping application, security controls, demonstrations, impact pages, logs and dashboards part of one coherent product.

### Core product statement

> SecZero lets visitors use a realistic e-commerce application, understand how it is secured, experience controlled privacy and attack scenarios, inspect the resulting evidence, and learn how to prevent the underlying risks.

### Important distinction

SecZero must be technically honest. It can create a cinematic and memorable cybersecurity experience, but it must never falsely claim that a server can secretly watch a person, read unrelated browser data, access a device sensor without browser-mediated permission, or obtain information that was never transmitted. The product should clearly distinguish:

- Permission granted by the browser.
- A device resource currently being used by the page.
- Information transmitted from the browser to the server.
- Information retained by the application after transmission.
- Information an attacker might obtain in a hypothetical or simulated compromise.
- Events actually confirmed by the application/server versus simulated events.

---

## 2. Project Identity and Brand

### 2.1 Brand

- **Name:** SecZero
- **Tagline:** Shop. Secure. Explore.
- **Brand personality:** Confident, technically credible, premium, modern, slightly cinematic, educational and privacy-conscious.
- **Store category:** Electronics and gadgets.
- **Portfolio positioning:** A personal cybersecurity and full-stack development portfolio demonstrated through a working e-commerce product.

The website should not look like a terminal-themed hacking template. The shopping experience should resemble a refined technology retailer. The security and laboratory areas can use darker, more technical visual treatments while retaining the same brand identity.

### 2.2 Visual direction

Use a premium modern design system:

- Neutral backgrounds: white, off-white and carefully selected charcoal surfaces.
- Dark navy/charcoal for selected security panels and the footer.
- One restrained blue accent for links, focus states and primary actions.
- Green for verified/protected/success states.
- Amber for warnings and attention states.
- Red for actual or simulated security failures, always with a clear simulation label.
- Consistent spacing, rounded cards, subtle borders and restrained shadows.
- High-quality product photography with consistent aspect ratios and cropping.
- Strong typography hierarchy and generous whitespace.
- Responsive layouts for mobile, tablet and desktop.

Avoid excessive neon, random gradients, dense terminal screens on normal shopping pages, overuse of badges, and alarmist copy.

### 2.3 Brand naming rules

Use **SecZero** consistently in:

- Browser title and metadata.
- Header and footer.
- GitHub repository and documentation.
- Security Center and Attack Lab.
- Dashboard labels and report exports.
- Demo event names and route prefixes.

Do not introduce alternate public product names unless explicitly approved.

---

## 3. Goals and Non-Goals

### 3.1 Primary goals

1. Build a realistic, functional electronics e-commerce website.
2. Present the project owner through an About/Portfolio page.
3. Implement practical web application security controls.
4. Explain controls in the context of the features they protect.
5. Request browser permissions only when a visitor chooses a relevant service.
6. Demonstrate how browser permissions, cookies, sessions and server-side data handling work.
7. Provide controlled attack-and-defense demonstrations.
8. Show scenario-specific simulated impact pages and remediation journeys.
9. Record truthful security events and display meaningful analytics.
10. Deploy the secure public application using free tiers, subject to provider limits and terms.
11. Keep genuinely vulnerable applications and exploit exercises isolated in a local Docker environment.

### 3.2 Secondary goals

- Provide a professional GitHub portfolio repository.
- Demonstrate full-stack development, database design, authentication, authorization, privacy engineering, application security testing, logging and incident analysis.
- Provide a useful foundation for academic evaluation and a future technical report.
- Make the learning experience accessible to visitors without prior cybersecurity knowledge.

### 3.3 Non-goals for the initial release

- No real-money purchases or production payment processing.
- No collection of real card numbers, bank credentials, identity documents or sensitive personal information.
- No public, intentionally vulnerable production server.
- No secret camera, microphone, screen or location collection.
- No real credential theft, cookie theft, session hijacking or exfiltration against visitors.
- No automated attacks against third-party websites.
- No requirement to deploy a commercial-scale store.
- No paid APIs, paid SaaS products, paid email/SMS services or paid AI services without explicit approval.

---

## 4. Users, Roles and Access Levels

### 4.1 Visitor / Guest

Can:
- Browse public pages and products.
- Read About and portfolio information.
- Visit the Security Center.
- Read vulnerability explanations.
- Run public, safe, synthetic-data simulations that do not require an account.
- Use privacy experiments after contextual consent.
- View public project information.

Cannot:
- Access customer account data.
- Access admin functions.
- Read other users' orders or profiles.
- Access protected lab records.

### 4.2 Registered Customer

Can:
- Manage their own profile.
- Optionally add a profile photo.
- Manage their own addresses and preferences.
- Browse products and maintain a cart.
- Place mock orders.
- View only their own order history.
- Manage privacy preferences and review their own consent/event history where appropriate.
- Track their own learning progress if learning accounts are enabled.

### 4.3 Administrator / Store Owner

Can:
- Manage products, categories, inventory and mock orders.
- View customer records only when required for store administration.
- View security events and platform analytics.
- Manage security scenarios and educational content.
- Review remediation status.
- Manage role assignments through a protected process.

Admin access must be enforced server-side. Hiding admin buttons in the frontend is not authorization.

### 4.4 Lab identity

The attack lab should use dedicated synthetic identities such as Demo Customer A, Demo Customer B and Demo Administrator. It must never use real customer accounts as attack targets.

---

## 5. Application Information Architecture and Sitemap

The application should have a clear navigation structure. The final design may use dropdowns or grouped navigation, but the information architecture should remain understandable.

### 5.1 Public navigation

- Home
- Shop
  - All Products
  - Audio
  - Wearables
  - Computing
  - Mobile and Accessories
- About
- Security Center
- Privacy & Exposure Lab
- Attack Lab
- Sign In / Account
- Cart

### 5.2 Customer account area

- Account Overview
- Profile Details
- Profile Photo
- Saved Addresses
- Order History
- Order Details
- Privacy & Consent Settings
- Learning Progress (optional)
- Sign Out

### 5.3 Security Center

- Security Center Overview
- Security Guided Tour
- Authentication and Session Security
- Access Control
- Input Handling and Injection Prevention
- Browser Security and XSS Protection
- Cookie Security
- API Security
- File Upload Security
- Checkout and Business Logic Security
- Logging and Monitoring
- Security Controls Reference

### 5.4 Privacy & Exposure Lab

- Privacy Lab Overview
- Camera Experiment
- Microphone Experiment
- Location Experiment
- Notifications Experiment
- Clipboard Experiment (only where supported and user-initiated)
- Screen Sharing Experiment (only with explicit browser selection)
- Cookie and Session Inspector
- Permission Center
- Digital Footprint Timeline
- Server Exposure Inspector
- Privacy Remediation Checklist

### 5.5 Attack Lab

- Attack Lab Overview
- Web Application Attacks
- Authentication and Session Attacks
- Authorization and API Attacks
- Browser and Client-Side Risks
- Server and Configuration Risks
- E-commerce Business Logic Risks
- Availability and Monitoring Scenarios
- Scenario Detail
- Simulation Result

### 5.6 Impact Explorer

- Impact Explorer Overview
- Scenario-specific impact routes
- Simulated compromised-page views
- Server-side evidence views
- Remediation guides
- Secure implementation examples
- Retest results
- Incident report view

### 5.7 Admin area

- Admin Overview
- Product Management
- Category Management
- Inventory Management
- Mock Order Management
- User/Role Management (restricted)
- Security Events
- Attack Simulation Analytics
- Privacy/Consent Analytics (aggregate and privacy-minimizing)
- Remediation Tracking
- Content/Scenario Management
- Audit Log

### 5.8 Suggested route structure

Routes may be adjusted to Next.js conventions, but use a consistent route design such as:

```text
/
/shop
/shop/category/[slug]
/products/[slug]
/cart
/checkout
/about
/auth/sign-in
/auth/sign-up
/account
/account/profile
/account/addresses
/account/orders
/account/orders/[id]
/account/privacy
/security-center
/security-center/tour
/security-center/controls/[slug]
/privacy-lab
/privacy-lab/camera
/privacy-lab/microphone
/privacy-lab/location
/privacy-lab/notifications
/privacy-lab/clipboard
/privacy-lab/screen-sharing
/privacy-lab/cookies
/privacy-lab/permissions
/privacy-lab/server-exposure
/attack-lab
/attack-lab/[category]
/attack-lab/scenarios/[slug]
/lab/results/[runId]
/lab/impact/[scenarioSlug]
/lab/remediation/[scenarioSlug]
/admin
/admin/products
/admin/orders
/admin/security-events
/admin/analytics
/admin/remediation
```

Protect customer and admin routes with server-side authentication/authorization checks. Public educational pages can remain accessible without signing in.

---

## 6. E-Commerce Experience

The store must be functional enough to demonstrate a complete shopping workflow, while clearly identifying itself as a portfolio/demo store with mock payments.

### 6.1 Homepage

Include:
- Premium SecZero hero section.
- Clear value proposition and Shop CTA.
- Featured products.
- Product categories.
- New arrivals or recommended products.
- A concise introduction to the Security Center.
- A restrained callout to explore the Privacy & Exposure Lab.
- About/portfolio introduction.
- Footer with contact, navigation, privacy and project information.

The homepage should primarily look like an electronics retailer, not a security dashboard.

### 6.2 Product catalogue

Include:
- Product cards with image, name, price, short detail and availability.
- Category filtering.
- Search.
- Sorting by price/name/newest.
- Pagination or sensible incremental loading.
- Empty states and loading states.
- Responsive grid.

### 6.3 Product detail page

Include:
- Image gallery.
- Product name and description.
- Price and stock status.
- Technical specifications.
- Quantity selector.
- Add to Cart action.
- Related products.
- Reviews/ratings if implemented.
- Security Explorer link explaining how this feature is protected.

### 6.4 Shopping cart

Include:
- Product and quantity details.
- Quantity changes.
- Remove item.
- Subtotal and mock delivery/tax calculation.
- Continue shopping.
- Proceed to checkout.
- Empty cart state.

Server must recalculate prices and totals. Never trust a client-submitted total or product price.

### 6.5 Checkout and mock payment

Include:
- Delivery address selection or creation.
- Order summary.
- Final server-calculated total.
- Clearly labelled mock payment method.
- Order confirmation and order number.

Do not request or store real card details. Use an explicit demo payment outcome. Do not suggest that a real payment was processed.

### 6.6 Customer order history

Customers can view only their own orders. Order details should include items, quantities, total, date, delivery address snapshot and mock payment status. This feature is the principal context for the IDOR/BOLA demonstration.

### 6.7 About / Personal Portfolio page

Present the project owner as the creator of SecZero. Content may include:
- Profile introduction.
- Cybersecurity interests and technical skills.
- Development philosophy.
- Selected projects and certifications, if supplied by the owner.
- Contact/social links, if supplied.
- Short explanation of the SecZero project.

Do not invent qualifications, employment history, certifications or contact information. Use editable placeholders until verified content is provided.

---

## 7. Registration, Profile Completion and Authentication

### 7.1 Registration

- Email/password registration through the selected authentication provider.
- Clear validation and error states.
- Password policy guidance.
- Sign-in and sign-out.
- Session lifecycle management.
- Optional future MFA.

### 7.2 Profile completion

After registration, suggest completing the account profile. Do not make optional profile fields or camera permission mandatory.

Profile fields may include:
- Display name.
- Email (provider-managed where appropriate).
- Optional phone number only if genuinely needed.
- Optional profile photo.
- Optional delivery address managed separately.

### 7.3 Profile photograph flow

Offer three choices:
1. Take a photo.
2. Upload an existing photo.
3. Skip for now.

Only when the user selects **Take a photo**:
- Explain why camera access is needed.
- Ask the user to continue.
- Trigger the real browser camera permission request from that user action.
- Show a visible live preview and capture control.
- Provide Stop/Cancel.
- Let the user review the photo.
- Ask for confirmation before uploading.
- Clearly state that the server receives the image only after upload confirmation.
- Show where the image is stored and how to delete/replace it.

Stop the media tracks when the user stops capture, leaves the capture flow, or the component unmounts. Do not keep a hidden stream running.

### 7.4 Authentication security

Use the authentication provider's supported secure flow. Enforce authorization on the server and database. Apply secure session handling, safe redirects, appropriate rate limiting and session invalidation on logout. Never store plaintext passwords.

---

## 8. Contextual Browser Permissions and Services

This is a signature part of SecZero.

### 8.1 Just-in-time permission rule

**Never request every permission on page load or at registration.** A browser permission is requested only after the visitor deliberately chooses a service that genuinely requires it.

Every permission-dependent service must:
1. Explain the feature and why the permission is needed.
2. Explain what the browser feature will be used for.
3. Offer an alternative or Skip option where possible.
4. Wait for a clear user action.
5. Trigger the real browser permission flow.
6. Show whether permission was granted, denied, unavailable or unsupported.
7. Show when the resource is active.
8. Provide a visible stop/close control.
9. Minimize collection and transmission.
10. Explain data retention and deletion.

### 8.2 Service-to-permission mapping

| Permission/API | Useful SecZero service | When to request | Alternative |
|---|---|---|---|
| Camera | QR product scanner or profile photo capture | When user selects Scan or Take Photo | Manual product lookup or photo upload |
| Microphone | Voice product search | When user selects Voice Search | Text search |
| Geolocation | Nearby service centre or delivery estimate | When user selects Find Nearby | Manually enter a city/postcode |
| Notifications | Order status notifications | When user selects Enable Notifications | In-app order status page |
| Clipboard | Copy order/tracking number; optional paste helper | Only on a user-initiated clipboard action where supported | Manual copy/paste |
| Screen capture | Optional support/diagnostic demonstration | When user selects Share Screen and browser prompts for selection | Text description or screenshot upload |

Do not invent a permission requirement for a feature that does not need it. Copying text should use the browser's normal copy capability and should not trigger a clipboard read request. Reading clipboard data is a separate, constrained action and must be user initiated where the browser requires it.

### 8.3 Permission status

The Permission Center may show:
- Granted.
- Denied.
- Prompt/not yet requested.
- Unsupported.
- Unknown/unavailable.

Permission API support varies by browser and permission type. Handle unsupported states gracefully. A website cannot universally revoke a browser permission through JavaScript. Provide instructions or a link to the browser's site settings where possible.

### 8.4 Camera privacy experiment

Purpose: demonstrate the difference between browser permission, active capture, data transmission and server retention.

Suggested journey:
1. Visitor chooses the QR scanner or profile-photo feature.
2. SecZero explains the camera use.
3. Visitor authorizes the browser prompt.
4. Camera preview starts and an obvious active-camera indicator is shown.
5. Visitor uses the feature.
6. After approximately two minutes of experiment time, a cinematic privacy-awareness reveal appears. The timer must be visibly described as an educational timer, not an indicator of hidden surveillance. Handle background tabs and paused execution honestly.
7. Stop the stream or ask whether to continue, depending on the experiment design. Never hide active capture.
8. Explain that permission may remain granted after the stream stops, subject to browser/device rules.
9. Explain that the server cannot receive the live camera stream unless the application transmits it.
10. Offer a separate, explicit action to send one test snapshot to the demonstration server.
11. Show the exact image received in a server inspector, mark it as synthetic/test submission, and apply a short, disclosed retention policy.
12. Provide Delete Now and revoke-permission guidance.

The default camera flow must not upload an image automatically. Only the explicitly confirmed test-upload flow may transmit it.

### 8.5 Microphone experiment

- User deliberately selects Voice Search or the microphone lab.
- Explain audio access and purpose.
- Request browser permission through a real user action.
- Show a visible active microphone indicator and audio-level visualizer.
- Do not record or transmit audio by default.
- If recording is included, show Start Recording and Stop Recording.
- Before upload, show a separate confirmation and explain retention.
- Use a short synthetic/test recording only; provide deletion.
- Provide text-search alternative.

### 8.6 Location experiment

- User selects Find Nearby or a location lab.
- Explain that the website requests the device's current location for the selected task.
- Request location only at this point.
- Show the result locally first where possible.
- Before sending coordinates to the server, explain that transmission and request confirmation if the use case does not already clearly require it.
- Minimize precision and retention; offer manual location entry.
- Do not continuously track location in the initial release.

### 8.7 Notifications

- Request only after user chooses Enable Order Notifications.
- Explain what notifications will contain and how to disable them.
- Use a demo notification, not misleading security alerts.
- Never claim a website can read arbitrary existing notifications.
- Provide in-app alternatives.

### 8.8 Screen sharing

- Request only after explicit selection.
- Use the browser's native screen/window/tab selection prompt.
- Clearly display sharing state and a Stop Sharing control.
- Do not attempt to bypass the browser's selection/consent rules.
- Do not record or upload the shared screen without a separate explicit confirmation.

---

## 9. Cookie Consent, Cookie Inspector and Session Security

### 9.1 Cookie consent

Show a cookie preference banner at an appropriate first visit. Provide:
- Accept All.
- Reject Optional.
- Customize.

Cookie categories:
- **Strictly necessary:** authentication/session and essential application operation.
- **Functional:** preferences that are not strictly necessary.
- **Analytics:** optional usage measurement.
- **Marketing:** omit unless a genuine, approved marketing use is introduced.

Do not load optional analytics/marketing cookies before consent. Do not mislabel optional cookies as essential. Provide a persistent preference centre.

### 9.2 Session cookie controls

Use the authentication provider's supported secure session mechanism. Where the application manages cookies, use suitable attributes such as:
- HttpOnly for session cookies where appropriate.
- Secure in HTTPS environments.
- An appropriate SameSite policy.
- Narrow path/domain scope.
- Appropriate expiry and rotation.

The exact configuration must match the authentication integration. Do not expose a production session secret to client JavaScript.

### 9.3 Cookie Inspector

Show cookie names, categories, purpose, expiry/scope where safely available, and security attributes where observable. Never reveal actual session-token values. Display tokens as `[REDACTED]` or show only safe metadata.

Explain:
- A cookie is not the same as a browser permission.
- HttpOnly prevents JavaScript from reading that cookie; it does not stop the browser from sending it to the server when applicable.
- Secure constrains transmission to HTTPS.
- SameSite helps control cross-site cookie sending.
- Cookie deletion does not automatically erase server-side records.

---

## 10. Security Center and Guided Learning

The Security Center explains the protections implemented behind actual SecZero features.

### 10.1 Learning design

Each feature-level security explanation should use the same template:
1. Feature being used.
2. What information or action it handles.
3. Main security risks.
4. Security control protecting it.
5. How the control works in plain language.
6. Where the control is implemented (browser, frontend, server, database or infrastructure).
7. A safe way to verify it.
8. Relevant attack simulation.
9. Remediation and further reading.

### 10.2 Feature-to-control mapping

| SecZero feature | Main controls to explain |
|---|---|
| Registration | Password hashing, validation, abuse protection |
| Login | Authentication, MFA options, rate limiting, secure sessions |
| Profile | Authorization, data minimization, upload validation |
| Product search | Parameterized queries, input validation |
| Product reviews | Output encoding, safe rendering, CSP |
| Orders | Object-level authorization/BOLA/IDOR prevention |
| Admin panel | RBAC, least privilege, audit logs |
| Checkout | Server-side pricing, transaction integrity, CSRF protection |
| File/photo upload | File type/size validation, safe storage, access control |
| Browser permission services | Just-in-time consent, minimization, visible capture, retention controls |
| APIs | Authentication, authorization, schema validation, rate limits |
| Entire application | Security headers, error handling, dependency management, monitoring |

### 10.3 Guided tour

Use a guided-tour library or custom accessible tour. It should:
- Be dismissible.
- Support keyboard navigation.
- Avoid blocking essential page interaction.
- Explain the current feature, not dump all information at once.
- Offer Skip, Back and Next.
- Remember completion only where appropriate and privacy-preserving.
- Provide a way to replay the tour.

---

## 11. Attack Lab — Complete Scope

The Attack Lab should be organized by category. Each scenario must have an educational explanation, a controlled demonstration, an impact description, a defense and a verification/retest.

### 11.1 Required structure for every scenario

Each attack scenario should contain:
- Scenario ID and title.
- Category and relevant weakness.
- Difficulty/learning level.
- Affected SecZero feature.
- Preconditions.
- Vulnerability explanation.
- Safe demonstration mode.
- Expected observable result.
- Possible real-world impact.
- Affected security properties: confidentiality, integrity and/or availability.
- Detection/logging signals.
- Prevention and remediation.
- Secure implementation reference.
- Retest procedure and expected secure result.
- Clear label distinguishing simulation from an actual compromise.

### 11.2 Attack categories and candidate scenarios

#### A. Injection and input-handling risks

- SQL injection.
- Stored XSS.
- Reflected XSS.
- DOM-based XSS.
- Command injection (mock scenario or local isolated lab only).
- Path traversal (synthetic file-access simulation or local lab).
- XML external entity processing (XXE; local isolated lab if implemented).
- Unsafe file upload.

#### B. Authorization and API risks

- IDOR/BOLA: attempt to access another demo customer's order.
- Broken function-level authorization: customer attempts admin-only action.
- Privilege escalation: role boundary violation.
- Excessive data exposure through APIs.
- Missing or weak API rate limits.
- Mass assignment/unsafe object updates.

#### C. Authentication and session risks

- Weak password policy.
- Brute-force simulation using a small fixed synthetic attempt set.
- Credential-stuffing simulation using synthetic accounts only.
- Session lifecycle/configuration weakness.
- Session fixation concept demonstration.
- MFA-flow weakness simulation.
- Account enumeration through response differences.
- Logout/session invalidation testing.

#### D. Browser/client-side and privacy risks

- Unsafe cookie configuration.
- XSS consequences and HttpOnly cookie protection distinction.
- Clickjacking demonstration.
- Excessive browser permission requests.
- Unnecessary data collection.
- Insecure local storage of synthetic demo data.
- Weak Content Security Policy comparison.
- Notification phishing/social-engineering simulation.
- Clipboard data exposure using an explicit user-initiated sample.
- Camera/microphone/location permission and transmission demonstrations.

#### E. Server and configuration risks

- Security misconfiguration.
- Verbose error disclosure.
- Directory listing (local lab or synthetic view).
- Exposed mock configuration/secrets.
- Insecure dependency/version demonstration.
- SSRF concept simulation with allowlisted mock endpoints; no access to real metadata services or internal networks.
- Unsafe deserialization concept simulation/local lab only.
- Missing security headers.
- Weak file-storage access controls.

#### F. E-commerce/business-logic risks

- Client-side price manipulation attempt.
- Cart quantity tampering.
- Coupon reuse or single-use discount abuse.
- Payment-state manipulation (mock payment only).
- Unauthorized refund request.
- Overselling/race-condition simulation using mock inventory.
- Order ownership bypass.
- Checkout total manipulation.

#### G. Availability and monitoring risks

- Safe rate-limit demonstration.
- Simulated traffic spike/resource exhaustion; do not run a real denial-of-service test against public infrastructure.
- Security event generation and alerting failure.
- Log tampering concept demonstration using immutable/audit comparison, without destructive activity.

### 11.3 First release priorities

Do not build dozens of shallow simulations. The first release should contain approximately 12–15 complete attack-and-defense scenarios, preferably:

1. IDOR/BOLA on customer orders.
2. SQL injection in a controlled product-search/login scenario.
3. Stored XSS in product reviews.
4. Reflected XSS in a controlled search result scenario.
5. CSRF against a mock state-changing action.
6. Authentication brute-force/rate-limit simulation.
7. Session/cookie misconfiguration comparison.
8. Broken function-level authorization/admin access.
9. Unsafe file upload simulation.
10. E-commerce price/checkout manipulation.
11. Coupon reuse/business-logic abuse.
12. Security misconfiguration/debug information exposure.
13. API authorization/rate-limit weakness.
14. Permission/data-exposure scenario.
15. Logging and alerting failure scenario.

The precise release set may change after threat modeling, but each selected scenario must be fully implemented and tested.

### 11.4 Two execution modes

**Mode 1 — Public safe simulations:**
- Deterministic scenarios running in the public SecZero application.
- Synthetic demo accounts and records only.
- No real exploit payloads against the production application or third-party systems.
- Simulated vulnerable result and protected result clearly labelled.
- Suitable for public visitors and portfolio demonstrations.

**Mode 2 — Local isolated vulnerable lab:**
- Genuine vulnerable implementations may be provided for selected exercises.
- Run with Docker on the developer's machine.
- Never expose vulnerable containers to the public internet.
- Use synthetic data, non-root containers, restricted networking, ephemeral storage and clear reset instructions.
- Keep lab credentials unrelated to real accounts.
- Use OWASP Juice Shop or other appropriately licensed training applications only where useful.

Do not implement a frontend toggle that disables security in the live store. The real store must always remain protected.

---

## 12. Privacy & Exposure Lab — Cinematic Experience

This is a signature feature and should feel memorable without making false claims.

### 12.1 Name and message

Suggested feature name: **What You Allowed. What Remains.**

Suggested supporting message: **Understand what your browser allowed, what your website received, and what may remain stored.**

### 12.2 Three distinct timelines

Every permission experiment should distinguish:

1. **Permission lifetime:** Whether the browser currently reports permission granted/denied/prompt/unknown, subject to browser support and rules.
2. **Active resource usage:** Whether camera, microphone, location request, screen capture or another browser resource is currently being used by the page.
3. **Previously transmitted data:** Whether a test image/audio/location sample or other data was actually sent to the server and whether it remains stored under the stated retention policy.

Do not imply that permission granted means a live stream is active. Do not imply that a server can independently activate a device sensor. Do not imply a data item was received unless a server receipt event confirms it.

### 12.3 Two-minute reveal

For a camera experiment:
1. User deliberately chooses a camera-dependent feature.
2. SecZero explains why camera is needed.
3. User chooses Continue and the real browser prompt appears.
4. Camera becomes visibly active.
5. User uses QR scan or profile capture.
6. The educational timer begins and is visible.
7. At around two minutes, show a reveal about persistent permission and data already shared.
8. Stop capture or explicitly ask whether to continue. Never conceal camera activity.
9. Explain that the browser permission may remain granted even when the stream stops.
10. Explain that the server only receives image data when the application transmits it.
11. Offer a separate explicit test-upload action.
12. After confirmation, show the exact synthetic/test image receipt in the server inspector.
13. Show retention status and a Delete Now action.
14. Offer browser permission revocation guidance.

The timer is an educational presentation device, not evidence of surveillance. Do not use hidden capture or delayed covert uploads.

### 12.4 Microphone, location and screen sharing

Apply the same lifecycle distinction:
- Permission/request status.
- Active access state.
- Actual user-generated data.
- Explicit transmission.
- Server receipt.
- Retention/deletion.

### 12.5 Attacker perspective

Show a panel titled **What could an attacker discover?** It must clearly label:
- Confirmed data actually received by SecZero.
- Data available within the current user's authorized application context.
- Hypothetical data that might be exposed under a specific simulated compromise.

Do not portray hypothetical exposure as a real attack. Use synthetic records and redacted tokens.

---

## 13. Impact Explorer and Simulated Compromised Pages

The Impact Explorer makes each simulation understandable to non-experts.

### 13.1 Flow

```text
Feature in SecZero
   ↓
Security explanation
   ↓
Choose attack scenario
   ↓
Run safe simulation
   ↓
Scenario result
   ↓
Internal simulated impact page
   ↓
Inspect evidence and consequences
   ↓
Read remediation
   ↓
Retest secure implementation
   ↓
Return to original feature
```

### 13.2 Impact page template

Every impact page should include:
1. Prominent **SIMULATED SECURITY INCIDENT** label.
2. Scenario name and unique run ID.
3. What happened.
4. What the simulated attacker achieved.
5. What data or function was affected.
6. What the server actually recorded.
7. Potential real-world consequences.
8. Confidentiality/integrity/availability impact.
9. Root cause.
10. Missing or ineffective security control.
11. Recommended fix.
12. Secure implementation explanation.
13. Retest button.
14. Link back to the affected SecZero feature.

### 13.3 Example impact routes

```text
/lab/impact/idor
/lab/impact/sql-injection
/lab/impact/stored-xss
/lab/impact/csrf
/lab/impact/session-configuration
/lab/impact/price-manipulation
/lab/impact/permission-exposure
```

Use internal routes only. Do not redirect to real compromised websites.

### 13.4 Server Exposure Inspector

Show a safe representation of server-side request metadata and explicitly transmitted demonstration data:
- HTTP method and route.
- Timestamp.
- Request ID.
- Sanitized user-agent details.
- IP-derived metadata only when necessary and responsibly handled; avoid retaining full IPs unnecessarily.
- Applicable cookie presence/name/attributes, with token values redacted.
- Safe request body fields.
- Authenticated demo identity and role.
- Authorization result.
- Database records returned in the simulation.
- Uploaded demonstration file receipt and retention status.

Never display production secrets, full session tokens, passwords, API keys or unrelated user data.

---

## 14. Server Activity Logs, Detection and Monitoring

### 14.1 Event sources

Distinguish at least these sources:
- Browser interaction event.
- Browser permission state observation.
- Client-side resource start/stop event.
- User-confirmed data submission event.
- Server request-received event.
- Server authorization decision.
- Database/storage action.
- Security control action.
- Attack simulation event.
- Simulated attacker observation.
- Remediation/retest event.

### 14.2 Event truth labels

Each event shown in the interface must identify its source and status, such as:
- `CLIENT_OBSERVED`.
- `SERVER_CONFIRMED`.
- `USER_CONFIRMED`.
- `SIMULATED`.
- `REDACTED`.

Do not generate fake server events to create a dramatic experience. Simulated events are allowed when clearly labelled.

### 14.3 Example camera event sequence

```text
[14:00:01] USER_SELECTED_CAMERA_FEATURE        USER_CONFIRMED
[14:00:03] CAMERA_PERMISSION_GRANTED           CLIENT_OBSERVED
[14:00:05] CAMERA_STREAM_STARTED                CLIENT_OBSERVED
[14:02:03] CAMERA_STREAM_STOPPED                CLIENT_OBSERVED
[14:02:04] PERMISSION_STATUS_STILL_GRANTED      CLIENT_OBSERVED
[14:02:10] USER_CONFIRMED_TEST_IMAGE_UPLOAD     USER_CONFIRMED
[14:02:11] TEST_IMAGE_RECEIVED                   SERVER_CONFIRMED
[14:02:12] RETENTION_POLICY_APPLIED              SERVER_CONFIRMED
```

Use real timestamps from actual events. The example values above are illustrative only.

### 14.4 Monitoring dashboard events

Examples:
- Authentication success/failure.
- Excessive login attempts.
- Unauthorized order access.
- Unauthorized admin function request.
- Invalid input rejected.
- Suspicious upload rejected.
- Rate limit triggered.
- Attack simulation started/completed.
- Permission experiment started/stopped.
- Test data upload received/deleted.
- Remediation test passed/failed.

---

## 15. Security and Privacy Controls

SecZero must be a secure application, not an intentionally vulnerable store.

### 15.1 Authentication and sessions

- Use a supported authentication provider flow.
- Never store plaintext passwords.
- Use suitable password hashing through the provider.
- Secure cookies/session handling.
- Session expiry and invalidation.
- Logout must invalidate/revoke the session as supported.
- Apply rate limits and safe error messages.
- Provide optional MFA if practical within free-tier constraints.

### 15.2 Authorization

- Server-side authorization on every protected operation.
- Role-based access control for admin functions.
- Object-level ownership checks for profiles, carts, addresses and orders.
- Deny by default.
- Never trust IDs or role values supplied by the client.
- Use database row-level security where supported and appropriate.

### 15.3 Injection and output handling

- Use parameterized database access through the chosen ORM/client.
- Validate data server-side.
- Use context-aware output encoding and safe rendering.
- Avoid unsafe HTML injection.
- Apply a restrictive Content Security Policy compatible with the app.
- Avoid exposing SQL, stack traces or internal configuration in user-facing errors.

### 15.4 Request protections

- CSRF protection for state-changing operations as appropriate to the authentication architecture.
- SameSite cookie policy.
- Origin/host validation where appropriate.
- Strict method and content-type handling.
- Rate limits on authentication, uploads, checkout and sensitive APIs.

### 15.5 File uploads

- Allow only required image types for profile photos.
- Validate content type and actual file content where practical.
- Enforce size limits.
- Generate storage names; do not trust user filenames.
- Store in private or appropriately restricted buckets.
- Do not execute uploaded content.
- Use safe retrieval paths and authorization.
- Provide deletion.

### 15.6 Configuration and dependencies

- Store secrets in deployment environment variables.
- Never commit `.env` files or credentials.
- Keep `.env.example` with placeholders only.
- Avoid unnecessary dependencies.
- Run dependency/security checks.
- Use security headers.
- Separate development, preview and production configuration.

### 15.7 Logging

- Do not log passwords, full session tokens, access tokens, card data or raw private media.
- Redact sensitive values.
- Limit retention.
- Restrict dashboard access.
- Record admin actions.
- Avoid collecting more personally identifiable information than necessary.

---

## 16. Dashboard and Analytics

### 16.1 Store administration dashboard

Show:
- Product count.
- Low/out-of-stock products.
- Mock order count.
- Order status distribution.
- Recent store activity.
- Basic sales simulation totals, clearly identified as demo data.

### 16.2 Security dashboard

Show:
- Security controls implemented/verified.
- Attack scenarios executed.
- Simulations with vulnerable outcome.
- Simulations successfully blocked by secure controls.
- Open remediation tasks.
- Security events by severity/type.
- Recent authorization denials.
- Rate-limit events.
- Detection/alert status.

### 16.3 Privacy dashboard

Show aggregate, privacy-minimizing information:
- Number of permission experiments initiated.
- Permission outcomes by type.
- Number of active versus stopped resource sessions as observed by the app.
- Number of explicit test uploads.
- Number of data deletion requests/completions.
- Cookie preference distribution where consent records are stored.

Avoid surveillance-style analytics. Do not create a dashboard that tracks people beyond the stated educational purpose.

### 16.4 Learning dashboard

Optional:
- Guided tour completion.
- Scenarios completed.
- Controls understood.
- Retests passed.
- Learning progress.

### 16.5 Metric definitions

Do not use ambiguous metrics. For example:
- “Attack prevented” means a defined test case was rejected by a verified control.
- “Vulnerability demonstrated” means a controlled scenario produced its expected synthetic result.
- “Control verified” means a test passed for a specific requirement; it does not certify the whole website as secure.
- “Security score” is a SecZero internal coverage indicator, not a compliance certification or guarantee.

---

## 17. Technical Architecture and Technology Stack

### 17.1 Selected stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js + TypeScript | Pages, layouts, client interactions and server-rendered routes |
| Styling | Tailwind CSS | Responsive design system |
| UI primitives | Accessible open-source component patterns | Consistent components |
| Database | Supabase PostgreSQL | Products, users' application data, orders, events and scenarios |
| Authentication | Supabase Auth | Registration, login and session integration |
| File storage | Supabase Storage | Profile photos and approved demonstration assets |
| Server/API | Next.js route handlers/server actions where appropriate | Business rules and protected operations |
| Hosting | Vercel Hobby | Public application deployment, subject to plan terms/quotas |
| Source control | GitHub | Repository, issues and version history |
| Local lab | Docker / Docker Compose | Isolated vulnerable exercises and test services |
| Functional tests | Playwright | Browser workflows and regression tests |
| Security testing | OWASP ZAP | Authorized testing of the SecZero application |
| Code quality | ESLint, TypeScript checks and formatting | Consistency and basic quality gates |

Use current stable versions at implementation time. Check compatibility before installing packages. Do not hardcode a version based on this document.

### 17.2 High-level architecture

```text
Visitor's Browser
       |
       v
SecZero Next.js Application (Vercel)
       |
       +---- Public storefront pages
       +---- Customer account pages
       +---- Security Center
       +---- Privacy & Exposure Lab
       +---- Safe public attack simulations
       +---- Impact Explorer
       +---- Admin dashboard
       |
       v
Server-side route handlers / validated business logic
       |
       +---- Supabase Auth
       +---- Supabase PostgreSQL + Row Level Security
       +---- Supabase Storage
       +---- Sanitized security event service
       |
       +---- No direct public connection to vulnerable lab

Developer Machine
       |
       +---- Docker isolated vulnerable lab
       +---- Synthetic test data
       +---- OWASP ZAP / Playwright tests
```

### 17.3 Critical separation

The public application and deliberately vulnerable exercises must be separated.

- The real store always uses secure controls.
- Public attack demonstrations are safe, controlled and synthetic.
- Genuine vulnerable code, if needed, runs only in a local Docker lab.
- Do not route public users to an internet-exposed vulnerable container.
- Do not store production credentials or personal data in the vulnerable lab.

### 17.4 Free-service policy

Target ₹0 in service/subscription costs by using open-source tools and free provider tiers. Free tiers have changing limits, eligibility rules and acceptable-use policies. Check them at setup/deployment time.

No paid service, premium API, paid domain, paid monitoring, paid email/SMS provider or paid AI service may be introduced without explicit approval.

The public app must remain a portfolio/demo project. Do not turn the mock checkout into real commerce without a separate architecture, legal, privacy and payment review.

---

## 18. Database Conceptual Model

The final schema should be produced during backend implementation. The following is the logical entity inventory.

### 18.1 Store entities

- `profiles`: user profile fields, display name, optional photo path, created/updated timestamps.
- `roles` or secure role claims: customer/admin roles, not editable by arbitrary users.
- `categories`: product categories.
- `products`: name, slug, description, price, stock, image references, active status.
- `carts`: customer cart identity.
- `cart_items`: product, quantity and cart relation.
- `addresses`: customer-owned addresses.
- `orders`: owner, status, server-calculated total, mock payment status, timestamps.
- `order_items`: immutable product/price/quantity snapshots.

### 18.2 Security and privacy entities

- `consent_preferences`: categories, selection, version, timestamp and user/anonymous reference where appropriate.
- `permission_events`: permission type, user action, observed status, timestamp, source and experiment ID. Avoid storing actual device data here.
- `data_transfer_records`: type of explicitly submitted test data, purpose, receipt ID, retention/deletion status. Do not store raw image/audio in the event table.
- `security_events`: event type, severity, source, actor reference where safe, request ID, outcome, timestamp and redacted details.
- `audit_events`: privileged administrative changes.

### 18.3 Learning/lab entities

- `lab_scenarios`: slug, title, category, description, difficulty, safe mode, remediation content and active status.
- `lab_runs`: scenario, synthetic actor, outcome, timestamp, mode and result summary.
- `scenario_evidence`: sanitized evidence associated with a run.
- `security_controls`: control name, category, implementation reference and verification state.
- `control_tests`: test case, expected outcome, actual outcome, timestamp and build/version reference.
- `remediation_tasks`: related finding, owner, status and verification evidence.
- `learning_progress`: optional completion data for registered learners.

### 18.4 Database rules

- Enforce row-level access where supported.
- A customer can read/update only their own profile and addresses.
- A customer can read only their own cart and orders.
- Public visitors can read only active public products and categories.
- Admin operations require trusted server-side role verification.
- Never rely only on UI visibility for security.
- Store order line-item snapshots so later product-price changes do not rewrite past orders.
- Use generated IDs and server-side timestamps.
- Add indexes for common queries and foreign keys.
- Avoid storing raw request bodies when they may contain sensitive data.

---

## 19. Design System and Interaction Requirements

### 19.1 Global components

Create reusable components for:
- Header and responsive navigation.
- Footer.
- Product card and product grid.
- Price display.
- Category navigation.
- Search/filter controls.
- Form fields and validation messages.
- Buttons and icon buttons.
- Modal/dialog and confirmation dialog.
- Toast/notification.
- Loading skeletons.
- Empty/error states.
- Security status indicator.
- Simulation status banner.
- Event log row.
- Scenario card.
- Impact summary panel.
- Permission explanation card.
- Consent banner and preference centre.
- Breadcrumbs.
- Accessible tabs and accordions.

### 19.2 State labels

Use consistent terms:
- Protected.
- Needs attention.
- Permission not requested.
- Permission granted.
- Permission denied.
- Resource active.
- Resource stopped.
- Data not transmitted.
- Data received by server.
- Retained.
- Deleted.
- Simulated.
- Server-confirmed.

Never use “compromised” for a normal user state unless it is clearly a simulation.

### 19.3 Accessibility

- Semantic HTML.
- Keyboard-operable navigation and dialogs.
- Visible focus states.
- Adequate contrast.
- Labels and instructions for every form control.
- Appropriate accessible names for icon buttons.
- Do not communicate state by colour alone.
- Respect reduced-motion preferences.
- Avoid flashing or rapidly animated security effects.
- Ensure camera/microphone status is also communicated in text.

### 19.4 Responsive behavior

All primary pages must work on:
- Mobile phones.
- Tablets.
- Laptop screens.
- Desktop displays.

Security tables and event logs need responsive alternatives rather than overflowing the viewport.

---

## 20. Main End-to-End User Journeys

### Journey A — First-time visitor

1. Opens SecZero homepage.
2. Sees premium electronics storefront.
3. Browses products.
4. Opens About or Security Center.
5. Starts the guided tour.
6. Visits a security explanation.
7. Runs a safe public attack simulation.
8. Opens the simulated impact page.
9. Reads remediation and retests.

### Journey B — New customer and profile photo

1. Visitor registers.
2. Completes authentication.
3. SecZero suggests profile completion.
4. User chooses Take Photo, Upload Photo or Skip.
5. Only if Take Photo is selected does SecZero explain camera use and request browser permission.
6. User takes a photo and reviews it.
7. User explicitly confirms upload.
8. Server receives and stores the profile image in the designated storage location.
9. User can replace or delete it.
10. Privacy Lab explains permission persistence separately from image retention.

### Journey C — Camera privacy experiment

1. User opens the Camera Experiment or QR scanner.
2. Reads the purpose and privacy explanation.
3. Grants browser permission.
4. Uses a visible camera preview.
5. Stops camera.
6. At the educational reveal, sees the difference between permission status, active capture and previously transmitted data.
7. Optionally submits a one-time test snapshot after a separate confirmation.
8. Server receipt is displayed in the Server Exposure Inspector.
9. User deletes the test data and receives confirmation.
10. User reviews browser permission revocation instructions.

### Journey D — IDOR demonstration

1. User opens demo order history.
2. Selects IDOR scenario.
3. Chooses vulnerable simulation using synthetic accounts.
4. Simulation displays another demo account's mock order in the lab result.
5. Internal impact page explains unauthorized access and confidentiality impact.
6. Server/event inspector shows the simulated authorization failure.
7. User reads server-side ownership validation remediation.
8. Runs protected version.
9. Request is rejected and event is recorded.

### Journey E — Admin security monitoring

1. Admin signs in.
2. Opens security dashboard.
3. Reviews recent server-confirmed and simulated events separately.
4. Filters by type/severity/source.
5. Opens an event detail.
6. Reviews the associated simulation and control.
7. Assigns or updates remediation.
8. Runs/records a retest.

---

## 21. Testing and Verification Strategy

### 21.1 Functional testing

Test:
- Registration and sign-in.
- Profile completion and optional photo flow.
- Product search/filter/sort.
- Cart updates.
- Checkout mock flow.
- Order history and ownership.
- Admin product/order management.
- Navigation and responsive layouts.
- Guided tour completion/replay.
- Permission denial and unsupported browser states.
- User stop/cancel actions.
- Data upload/delete.
- Impact page navigation.
- Dashboard filtering.

### 21.2 Security testing

- Customer cannot access another customer's profile/order/address.
- Customer cannot execute admin operations.
- Server recalculates prices and totals.
- Invalid input is safely handled.
- Stored output is encoded.
- State-changing actions have appropriate CSRF protections.
- Session cookies are configured appropriately.
- Sensitive values are not exposed in browser storage/logs.
- Upload constraints are enforced server-side.
- Rate limits work for sensitive endpoints.
- Database policies are tested as actual users/roles.
- Error pages do not reveal secrets or stack traces.

### 21.3 Attack scenario verification

Every simulation needs:
- A deterministic test fixture.
- A defined vulnerable-mode expected result.
- A defined protected-mode expected result.
- Evidence recorded with the correct source label.
- A remediation test.
- A reset mechanism.

### 21.4 Privacy verification

- No camera/microphone/location permission request at startup.
- Permission request only follows relevant user action.
- Denial does not break unrelated shopping features.
- Resource stops when requested and on component cleanup.
- No media/location data upload without explicit confirmation.
- Server event is created only after server actually receives the data.
- Deletion behavior is verified and clearly explained.
- No raw secrets or personal media in logs.

### 21.5 Tools

Use Playwright for functional/browser tests and OWASP ZAP for authorized testing of the SecZero application. Run genuine vulnerable-app exercises only against the local isolated lab.

---

## 22. Ten Development Phases

The project will be built in exactly ten major phases. Each phase should have its own detailed implementation specification, deliverables and acceptance criteria. Complete and verify each phase before starting the next.

### Phase 1 — Project Planning, Sitemap and UI/UX Design

**Goal:** Establish the complete design system and page architecture before backend implementation.

Deliverables:
- Brand identity and design tokens.
- Sitemap and navigation model.
- Page inventory.
- Homepage, product list/detail, cart and checkout designs.
- Authentication and profile designs.
- About/portfolio design.
- Security Center designs.
- Privacy & Exposure Lab designs.
- Attack Lab and Impact Explorer designs.
- Customer and admin dashboard designs.
- Responsive layouts.
- Main user-flow diagrams.
- Reusable component inventory.

Acceptance:
- All required pages are represented.
- Design is consistent and responsive.
- Navigation and page relationships are clear.
- Permission requests appear only in contextual service flows.
- Impact and simulation views are clearly labelled.

### Phase 2 — Technology Stack and Project Foundation

**Goal:** Create a clean, maintainable application foundation.

Deliverables:
- Next.js and TypeScript setup.
- Tailwind setup and design tokens.
- GitHub repository and branch approach.
- Supabase project connection.
- Environment-variable structure.
- Database client/server utilities.
- Shared layout and component foundations.
- Error/loading/not-found structure.
- Initial automated checks.
- Documentation and setup instructions.

Acceptance:
- App runs locally.
- Supabase connectivity is verified without exposing secrets.
- Build, type check and lint pass.
- Repository contains no credentials.

### Phase 3 — Frontend Pages and Navigation

**Goal:** Implement the complete responsive user interface using realistic placeholder/seed data where backend functions are not yet ready.

Deliverables:
- Public storefront pages.
- Product catalogue/detail screens.
- Account page shells.
- About page.
- Security Center pages.
- Privacy Lab pages.
- Attack Lab pages.
- Impact Explorer pages.
- Admin dashboard shells.
- Navigation, breadcrumbs, dialogs, empty states and loading states.

Acceptance:
- All agreed routes render.
- Links and buttons have clear behavior or are explicitly marked as forthcoming within development; no fake success actions.
- Mobile/tablet/desktop layouts work.

### Phase 4 — E-Commerce Backend and Core Functionality

**Goal:** Make the store usable end-to-end.

Deliverables:
- Authentication integration.
- Profiles and optional profile photos.
- Product/category database and admin CRUD.
- Search/filter/sort.
- Cart and cart items.
- Address management.
- Mock checkout.
- Order creation and history.
- Customer/admin role model.
- Database row-level security and ownership policies.

Acceptance:
- A customer can complete the mock purchase journey.
- Customers cannot read other users' records.
- Prices and totals are calculated server-side.
- Real payment data is never requested.

### Phase 5 — Secure Application Controls

**Goal:** Establish a secure baseline for the real store and APIs.

Deliverables:
- Authentication/session hardening.
- Server-side authorization and RBAC.
- Object-level ownership checks.
- SQL injection prevention.
- XSS-safe rendering.
- CSRF protections where required.
- Secure cookie configuration.
- File-upload validation.
- Rate limiting.
- Security headers/CSP.
- Safe error handling.
- Redacted logs and audit events.

Acceptance:
- Core security tests pass.
- Real application protections are always enabled.
- No public vulnerable toggle exists.

### Phase 6 — Security Center and Guided Tours

**Goal:** Teach the user how SecZero is protected in the context of actual features.

Deliverables:
- Guided tour system.
- Feature-specific security explanations.
- Security control catalogue.
- Cookie Inspector.
- Permission Center.
- Before/after control explanations.
- Links from features to relevant lessons and tests.

Acceptance:
- Visitors can understand the purpose of controls without reading a long generic article.
- Tours are accessible, dismissible and replayable.
- Explanations match actual implementation.

### Phase 7 — Privacy & Exposure Lab and Attack Simulations

**Goal:** Implement contextual permission experiments and the first set of safe attack-and-defense demonstrations.

Deliverables:
- Just-in-time permission requests.
- Camera, microphone, location, notification and other supported experiments.
- Two-minute educational reveal.
- Explicit data submission controls.
- Permission/resource/transmission timeline.
- First 12–15 attack scenarios, prioritized and tested.
- Synthetic data and reset support.
- Local Docker vulnerable lab for selected genuine exercises.

Acceptance:
- No permission prompts on initial page load.
- Denying permission leaves unrelated features usable.
- All uploads are explicit and observable.
- Public simulations are safe and synthetic.
- Local vulnerable environment is isolated.

### Phase 8 — Impact Explorer, Server Evidence and Remediation

**Goal:** Connect every scenario to a meaningful impact explanation and retest.

Deliverables:
- Scenario result pages.
- Internal simulated compromised-page routes.
- Server Exposure Inspector.
- Event/source labels.
- Evidence display with redaction.
- CIA impact explanation.
- Root-cause explanation.
- Secure code/control explanation.
- Remediation actions.
- Retest workflow.

Acceptance:
- Every completed scenario has an understandable result.
- Actual server receipts and simulated events are clearly distinguished.
- Sensitive values are never displayed.
- Retest demonstrates the secure control.

### Phase 9 — Admin, Security Analytics and Learning Dashboard

**Goal:** Provide visibility into application activity, security outcomes and learning progress.

Deliverables:
- Store admin dashboard.
- Security event explorer.
- Attack scenario metrics.
- Control verification dashboard.
- Privacy/permission experiment metrics.
- Remediation tracker.
- Learning progress (optional).
- Filtering, date ranges and charts.

Acceptance:
- Metrics are derived from recorded events, not hardcoded fake values.
- Simulated and server-confirmed activity are distinguishable.
- Admin access is enforced server-side.
- Personal data is minimized in analytics.

### Phase 10 — Quality Assurance, Documentation and Deployment

**Goal:** Deliver a secure, documented, portfolio-ready public application and local lab.

Deliverables:
- Functional test suite.
- Security regression suite.
- OWASP ZAP assessment of authorized targets.
- Responsive/accessibility checks.
- Performance/basic reliability review.
- Threat model.
- Architecture documentation.
- Database documentation.
- Security controls and testing report.
- GitHub README and screenshots.
- Vercel deployment.
- Supabase production configuration.
- Local Docker lab guide.
- Demo script and limitations statement.

Acceptance:
- Deployment works within free-tier limits and provider terms.
- No vulnerable lab is publicly reachable.
- Secrets are configured securely.
- All critical user journeys pass.
- Documentation accurately describes what is real, simulated and not implemented.

---

## 23. Free-Tier and Cost Policy

### 23.1 Preferred services

- Next.js, TypeScript and Tailwind CSS: open-source.
- Supabase Free: database, auth and storage, within current quotas.
- Vercel Hobby: hosting for a personal/non-commercial portfolio demonstration, subject to current terms and usage limits.
- GitHub Free: source control.
- Docker: local lab, subject to product licence terms.
- Playwright: browser testing.
- OWASP ZAP: security testing.
- Open-source charting and UI libraries where appropriate.

### 23.2 Cost rules

- Target ₹0 recurring infrastructure/software cost.
- Do not buy a custom domain for the initial release.
- Use the provided free deployment subdomain.
- Use mock payments.
- Use in-app notifications instead of paid email/SMS integrations.
- Use static educational text rather than paid AI APIs.
- Prefer self-built event analytics rather than paid analytics platforms.
- Keep media sizes, database usage and logs within free quotas.
- Check provider plan terms, limits and commercial-use eligibility before deployment.
- Ask for approval before adding a paid dependency.

---

## 24. Repository and Code Organization

The exact structure can evolve, but maintain separation of concerns. Example:

```text
seczero/
├── src/
│   ├── app/
│   │   ├── (store)/
│   │   ├── (auth)/
│   │   ├── account/
│   │   ├── security-center/
│   │   ├── privacy-lab/
│   │   ├── attack-lab/
│   │   ├── lab/
│   │   └── admin/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── ecommerce/
│   │   ├── security/
│   │   ├── privacy/
│   │   └── dashboards/
│   ├── features/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── orders/
│   │   ├── permissions/
│   │   ├── cookies/
│   │   ├── scenarios/
│   │   └── analytics/
│   ├── lib/
│   │   ├── supabase/
│   │   ├── validation/
│   │   ├── security/
│   │   └── utilities/
│   ├── types/
│   └── config/
├── supabase/
│   ├── migrations/
│   ├── seed.sql
│   └── policies/
├── lab/
│   ├── docker-compose.yml
│   ├── scenarios/
│   └── README.md
├── tests/
│   ├── e2e/
│   ├── security/
│   └── fixtures/
├── docs/
│   ├── architecture.md
│   ├── threat-model.md
│   ├── data-model.md
│   ├── security-controls.md
│   └── test-plan.md
├── public/
├── .env.example
├── README.md
└── package.json
```

### Coding standards

- Use TypeScript with strict settings.
- Prefer small reusable components.
- Keep business logic out of presentation components.
- Validate input on the server.
- Use typed data models and consistent error handling.
- Avoid unnecessary dependencies.
- Do not duplicate security logic across routes; centralize reusable checks.
- Write tests for authorization boundaries.
- Never hardcode secrets.
- Do not create fake success states for nonfunctional buttons.
- Keep documentation updated as features are implemented.

---

## 25. Definition of Done for the Entire Project

SecZero can be considered a complete first release when:

1. The premium storefront is responsive and usable.
2. Products, cart, mock checkout and order history work end-to-end.
3. Registration, login, profile and optional photo workflows work.
4. Customer and admin access boundaries are enforced server-side.
5. Core security controls are implemented and tested.
6. The Security Center explains controls that actually exist.
7. Browser permissions are requested only contextually.
8. Camera/microphone/location demonstrations show permission, active use, transmission and retention as separate states.
9. Cookie preferences and secure session behavior are implemented.
10. The first 12–15 selected attack scenarios work with synthetic data.
11. Genuine vulnerable exercises, if included, run only in an isolated local lab.
12. Every scenario has an impact page, remediation and retest path.
13. Server activity logs distinguish real events from simulated events.
14. Admin dashboards derive their values from real recorded data.
15. The public app is deployed using free tiers within provider terms.
16. Documentation and demo instructions are complete.

---

## 26. Rules for Codex and Future Development Sessions

Use this document as the master source of truth.

1. Build the project in the ten phases listed above.
2. Do not skip ahead or implement unrelated future phases unless explicitly requested.
3. Before each phase, read the master blueprint and the phase-specific requirements.
4. Inspect the existing repository before changing files.
5. Preserve already completed functionality and visual consistency.
6. Do not replace working code unnecessarily.
7. Do not claim that an API, control, dashboard metric or simulation works until it is implemented and tested.
8. Do not request all browser permissions at once.
9. Do not transmit camera, microphone, location, clipboard or screen data without a specific, visible user action and clear confirmation where transmission is involved.
10. Do not falsely imply that a granted permission means a server can independently access a device at any time.
11. Keep the real shopping application secure at all times.
12. Clearly label simulations, synthetic data and hypothetical attacker views.
13. Never deploy vulnerable containers publicly.
14. Do not introduce paid services without explicit approval.
15. Run relevant type checks, linting and tests after meaningful changes.
16. Provide a concise implementation summary, changed files, setup instructions and known limitations after each task.
17. If a requirement conflicts with browser security, provider terms or technical reality, explain the limitation and implement the safest accurate alternative.

---

## 27. Final Product Vision

A visitor should be able to:

1. Visit SecZero and experience a polished electronics e-commerce website.
2. Create an account and optionally complete a profile.
3. Use features such as QR scanning, voice search or nearby service discovery, with permission requested only when needed.
4. Understand what the browser allows and what information is actually transmitted.
5. Explore cookies, sessions and browser permission states.
6. Learn how the application protects accounts, orders, products and checkout.
7. Run controlled simulations of vulnerabilities.
8. See a clearly labelled simulated impact page.
9. Inspect sanitized server-side evidence and security events.
10. Learn the root cause and apply a remediation.
11. Retest and verify the protection.
12. Explore security metrics and monitoring dashboards.

The final impression should be:

> **SecZero is not just a website that talks about cybersecurity. It is a working web application that lets people experience how security and privacy work, see what can go wrong, inspect the evidence and learn how to defend the system.**

That is the complete vision for SecZero. All phase-specific Codex instructions should be derived from this blueprint and must remain consistent with it.
