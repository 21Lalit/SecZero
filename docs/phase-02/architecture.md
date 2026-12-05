# Foundation architecture

```text
Browser → App Router root layout → store or education shell → shared UI → local asset
                                  → explicit client island (menu/dialog/reference)
Future browser action → public-config boundary → provider browser client
Future protected request → account/admin proxy → verified provider claims
                         → request-scoped server client → DB privileges + RLS
Local operator → CLI environment validation → one anonymous fixture SELECT
```

The document root and pages render as server components. The header uses the actual pathname to indicate the current destination. Its native modal uses the browser top layer, restores focus to its opener and supports Escape. The interactive reference holds only transient component choices. Pages import no store backend. Product fixtures use integer paise and a single INR formatter.

The Phase 1 role and URL inventory remains authoritative for later work. Only the representative subset in [the projection](route-foundation.md) is registered now. Account/admin shells render public explanatory copy, without identity or private data. Navigation visibility grants no authority. A future customer or run read must check ownership server-side and use restrictive database policies. A future admin operation requires a verified role. No public-to-vulnerable-lab connection exists.

The browser client factory accepts only validated public settings. Server configuration, request cookies and the refresh helper live behind server-only imports. The proxy matches account/admin paths, skips requests with no provider session cookie and propagates session changes when present. Request clients are scoped to the request and use no shared data cache. Future server actions that modify sessions need a writable cookie adapter. Present components perform no user authentication.

The framework provides segment loading, client recovery with a genuine reset action, and an unknown-path response. Missing configuration yields an unavailable service at the access boundary. 401 maps to authentication required, 403 to denied, and network, rate-limit or server errors to transient failure. Future views should offer retry only for repeatable operations; no raw provider exception or request body belongs in the UI.
