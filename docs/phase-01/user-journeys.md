# User journeys

Open a starting screen below and follow the sequence in the prototype. Screen titles and controls describe fictional local records. Role names describe the intended production boundary. The Phase 1 gallery gives reviewers direct access to the designs. See the [route inventory](route-inventory.csv) for the full route set and the [verification report](verification-report.md) for observed outcomes.

## A · First visit and guided learning

**Actor and entry.** A guest starts on the storefront. The product collection is the first destination. Educational destinations remain available from the global navigation.

```text
Home → Shop → Security Center → Tour → Feature control → Scenario
  → Example result → Impact → Remediation → Protected retest → Return to feature
                  Tour step → Back / Next
                  Skip → Security Center → Replay tour
```

The visitor can read a control without completing the tour. If a result link lacks a matching fixture, the recovery path leads back to the lab index. The final screen describes the expected secure outcome for that example. The real guided tour belongs to Phase 6, public scenario behavior to Phase 7 and verified evidence to Phase 8. [Home](../../design/phase-01/index.html#/) · [Security Center](../../design/phase-01/index.html#/security-center) · [Tour](../../design/phase-01/index.html#/security-center/tour) · [Order ownership](../../design/phase-01/index.html#/security-center/controls/access-control)

## B · Registration and optional profile photo

**Actor and entry.** A guest opens sign-up and uses the synthetic identity. Future registration, sessions and customer-owned storage depend on Phase 4. Phase 5 establishes upload limits and retrieval controls.

```text
Sign-up preview → Profile suggestion → Photo choices
  Skip → Account overview
  Take photo → Camera purpose → Continue → Grant preview → Review synthetic image
                                        ↳ Deny / unsupported → Upload example / Skip
  Upload photo → Select supplied illustration → Review synthetic image
  Review → Cancel → Choices
         → Explicit upload confirmation → Example profile photo → Replace / Delete
  Delete → Confirm → Empty photo slot
         → Cancel → Existing picture
```

Registration itself requires no camera decision. Signing in with an invalid fixture shows a generic error. After session expiry, the recovery destination is sign-in. A failed photo change offers retry or cancel. The final state is an account with a replaceable example picture or an account with no picture. [Sign-up](../../design/phase-01/index.html#/auth/sign-up) · [Profile](../../design/phase-01/index.html#/account/profile) · [Photo choices](../../design/phase-01/index.html#/account/photo)

## C · Camera, educational reveal and deletion

**Actor and entry.** A visitor selects a QR scanner, or a demo customer chooses Take Photo. The experiment explains the purpose before presenting a request preview.

```text
Contextual camera entry → Explanation → Continue → Permission response
  Denied / unsupported / unknown → Manual lookup or photo alternative
  Granted → Visible example resource active → Stop or advance educational time
    → Approximately two-minute reveal → Stop / Continue visibly
    → Optional test snapshot review → Cancel or separately confirm submission
    → Fictional receipt and retention → Delete Now → Deleted fixture
    → Browser site-settings guidance
```

Permission, current resource use, data transmission and retained copies have separate fields. Stopping ends the illustrated resource session. A grant may persist in the browser until the person revokes it through browser controls. The two-minute step is an educational preview with an explicit advance action. A person can complete the lesson with the resource stopped and without submitting a snapshot. Example event times and receipt identifiers refer only to fixtures. Real observed receipts, expiry and deletion require Phases 7–8. [Camera](../../design/phase-01/index.html#/privacy-lab/camera) · [Server exposure](../../design/phase-01/index.html#/privacy-lab/server-exposure) · [Timeline](../../design/phase-01/index.html#/privacy-lab/timeline) · [Permissions](../../design/phase-01/index.html#/privacy-lab/permissions)

## D · Order ownership and IDOR

**Actor and entry.** A customer views a synthetic order in their own order history. The educational link opens a separate public case study. Future private runs must additionally enforce run ownership on the server.

```text
Demo order → Ownership explanation or IDOR case → Show fictional result
  → Incident impact → Inspect actor, owner and authorization evidence
  → Ownership check → Remediation → Protected retest → Return to order history
```

The case uses two demo identities and a supplied mismatched ownership outcome. The incident label stays visible wherever a compromised result is shown. The expected protected outcome withholds the order. If access is denied in the real store, the response should withhold customer details and offer the person's own orders. Phase 4 owns the order model, Phase 5 its enforcement, and Phases 7–8 the educational comparison and evidence. [Orders](../../design/phase-01/index.html#/account/orders) · [IDOR case](../../design/phase-01/index.html#/attack-lab/scenarios/idor) · [Impact](../../design/phase-01/index.html#/lab/impact/idor) · [Remediation](../../design/phase-01/index.html#/lab/remediation/idor) · [Retest](../../design/phase-01/index.html#/lab/retest/idor)

## E · Admin event review

**Actor and entry.** A reviewer opens the explicitly labelled admin example from the design gallery. Customers reach their own account from the storefront. Phase 9 will require a trusted admin role, minimal access and audited mutations.

```text
Admin preview → Store overview → Security events → Filters → Event detail
  → Review event source and linked case → Remediation task → Retest status
  → Audit history
  Empty filter result → Clear filters
  Denied → Leave restricted view
  Destructive change → Confirm or cancel → Audit entry design
```

In a future incident review, the operator needs a source, time, actor class, outcome, redacted evidence and correlation identifier. A source tag alone cannot establish that a real server recorded an event. Actual telemetry and audit retention are Phase 9 dependencies. [Admin overview](../../design/phase-01/index.html#/admin) · [Events](../../design/phase-01/index.html#/admin/security-events) · [Remediation](../../design/phase-01/index.html#/admin/remediation) · [Audit log](../../design/phase-01/index.html#/admin/audit-log)

## Purchase · Browse through order history

```text
Search / choose category → Filter and sort → Product → Quantity → Cart
  → Change quantity or remove → Checkout → Choose/create sample address
  → Review item totals, illustrative tax and delivery → Mock payment
  → Confirmation and demo reference → Order history → Order detail
```

A guest may browse and use the cart preview. Customer-owned address and order records will require Phase 4 authentication. An empty search offers clearing filters. Removing the final line returns to the empty cart. Missing address selection holds the reviewer at checkout. A failed mock outcome leaves the order available for review or retry. In production, the server will recalculate the total before committing an immutable order snapshot. Confirmation states that no real payment occurred. [Shop](../../design/phase-01/index.html#/shop) · [Cart](../../design/phase-01/index.html#/cart) · [Checkout](../../design/phase-01/index.html#/checkout) · [Confirmation](../../design/phase-01/index.html#/checkout/confirmation) · [History](../../design/phase-01/index.html#/account/orders)

## Preferences · Consent and inspection

```text
Visitor → Consent choices → Accept All / Reject Optional / Customize
  Customize → Inspect necessary, functional and analytics purposes → Save
            → Cancel → Prior choices
  Footer settings → Review or revise → Cookie inspector → Return to store
```

Necessary cookies support future essential functions. Functional and analytics categories require separate choices. The preview uses no trackers, cookies or real token values. A future production preference record would require a purpose, notice version and retention decision. The inspector shows a redacted value and unknown attributes when observation is unavailable. A future account preference history also requires an ownership check. [Preferences](../../design/phase-01/index.html#/cookies) · [Account privacy](../../design/phase-01/index.html#/account/privacy) · [Cookie inspector](../../design/phase-01/index.html#/privacy-lab/cookies)

## Contextual services and manual alternatives

Each row starts with a deliberate service choice. Continue opens an illustrative request state. Cancel exits before access. Stopping should end the active state. Real permission handling belongs to Phase 7. Any future server submission needs a separately explained purpose, explicit action and receipt. Only Phase 8 can connect that receipt to real server evidence.

| Entry and actor | Access branch and observable outcome | Decline, cancel or unsupported branch |
|---|---|---|
| Guest chooses voice product search | Show microphone purpose → Continue → Choose grant → Visible active microphone → Stop → Return to catalogue | Denied → Search by text. [Microphone](../../design/phase-01/index.html#/privacy-lab/microphone) · [Shop](../../design/phase-01/index.html#/shop) |
| Shopper asks for a nearby delivery estimate | Explain one-time coarse location → Continue → Show one fictional estimate → End request | Choose a manual sample location or return to delivery review. [Location](../../design/phase-01/index.html#/privacy-lab/location) · [Checkout](../../design/phase-01/index.html#/checkout) |
| Customer chooses order notifications | Explain order updates → Continue → Show opt-in state and illustrative outgoing message → Review browser site settings | Read in-app order history. The site can only send its own permitted notifications. [Notifications](../../design/phase-01/index.html#/privacy-lab/notifications) · [Orders](../../design/phase-01/index.html#/account/orders) |
| Customer chooses to copy a reference or use a paste helper | Copy preview writes a synthetic reference in the design. A separate user-initiated read preview reviews a supplied sample | Cancel or use the displayed reference manually. Clipboard contents remain untouched. [Clipboard](../../design/phase-01/index.html#/privacy-lab/clipboard) |
| Visitor chooses the optional support demonstration | Explain purpose → Continue → Illustrate the browser's tab/window/screen chooser → Show sharing state → Stop | Cancel chooser or use a written description. The browser mediates the surface choice. [Screen sharing](../../design/phase-01/index.html#/privacy-lab/screen-sharing) |

## Compact navigation

```text
Guest → Menu → Select Shop / About / education destination → Destination heading
             → Escape / close → Menu trigger
Guest → Direct search / cart / account utility → Chosen destination
Customer or admin preview → Section navigation → Select destination → Section heading
```

All destinations need a keyboard and touch path. The compact navigation must preserve route context, direct utilities and a way to dismiss it. Production shell translation belongs to Phases 2–3. The admin entry remains inside the design gallery. [Home](../../design/phase-01/index.html#/) · [Account overview](../../design/phase-01/index.html#/account)
