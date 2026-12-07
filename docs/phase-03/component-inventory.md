# Component inventory

| Components and location | Main consumers | Behavior |
| --- | --- | --- |
| Header, Footer, native Dialog, Button, LinkButton, Input, Select, Skeleton and ErrorState in src/components | All page families | Focus restoration, Escape, named fields, status and recovery. Root skip link targets main. |
| FeaturePage, Directory, Facts in src/components/layout/feature-page.tsx | Collections, account, labs and admin | Consistent headings, breadcrumbs, linked rows and definition lists. |
| ProductCard and Art in src/components/ecommerce | Home, catalogue, product, bag | One record supplies the price and art. Missing art uses an original local fallback. |
| Browse and ProductDetails in src/features/catalogue | Collection and product families | URL filters, stable sorting, result announcement, keyboard gallery, quantity bounds. |
| CartProvider, CartPage, Checkout and Summary in src/features/cart | Bag, global count and protected-route previews | Local state, derived totals, line removal and separate confirmation. |
| Auth, AccountPreview and Photo in src/features/account | Identity and customer examples | Read-only sample credentials, validation, cancellation, address changes and photo review. |
| Tour, ScenarioList, Control and RunView in src/features/education | Control catalogue, case pages and impact views | Planned status, tour steps, evidence provenance, consequence, remedy and expected retest. |
| Experiment, Preferences and PrivacyDetail in src/features/privacy | Six contextual services and five inspectors | Independent permission/use/receipt state, alternative paths, optional choices and reset. |
| Dashboard in src/features/admin | Twelve read-only dashboard sections | Actual row filtering, sorting, paging, accessible meters with counts and detail dialogs. |
