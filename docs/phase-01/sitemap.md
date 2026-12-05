# Sitemap

The path after # in the local preview is the canonical route. [The inventory](route-inventory.csv) expands dynamic paths into concrete variants and records their blueprint section, access boundary, intended implementation phase and destinations.

```text
/ Store
  /shop → category/{audio,wearables,computing,mobile-accessories}
        → /products/{product} → /cart → /checkout → /checkout/confirmation
  /about   /privacy   /cookies   /404   /error
  /auth/{sign-up,sign-in,sign-out}
  /account → profile → photo
           → addresses
           → orders → orders/SZ-1042 → ownership scenario
           → privacy
  /security-center → tour → controls/{control} → related scenario
  /privacy-lab → camera, microphone, location, notifications, clipboard, screen-sharing
               → cookies, permissions, timeline, server-exposure, checklist
  /attack-lab → {category} → scenarios/{scenario}
  /lab/results/demo-{scenario} → /lab/impact/{scenario} → /lab/report/{scenario}
                               → /lab/remediation/{scenario} → /lab/retest/{scenario}
  /lab/impact → published impact examples
  /gallery → /style-guide
           → explicitly labelled synthetic administrator preview
              /admin → products, categories, inventory, orders, users
                     → security-events, analytics, privacy-analytics
                     → remediation, scenarios, audit-log
```

Profile photo, preferences, timeline, checklist, report and retest have dedicated destinations so reviewers can deep-link to each. Data redaction and simulated compromised-page content are sections within results/impact. The general controls reference is the tenth control article. The gallery and component studio are Phase 1 review tools. There are no duplicate login, store or lab aliases. Optional future screens appear only in the inventory.
