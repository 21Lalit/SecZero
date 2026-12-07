# Scope and decisions

- Keep the six approved product records and six corresponding product silhouettes. The 16–24 item target applies when catalogue design is unspecified. A page size of three gives both pagination and cross-category browse coverage.
- Preserve the original system font, palette, headline, wordmark, illustration style and store shell. The six original products use a full-product view plus a finish detail. Halo has a separately authored detail illustration.
- Use a root React provider for the preview bag and receipt. Reload resets them. This implementation reads no localStorage, so stale or malformed storage cannot affect pricing or quantities. Cookie choices live only in this tab’s memory. Forms use fictional values and fixed examples.
- Honor every inherited customer-owner, run-owner and admin classification. Canonical restricted URLs redirect to the sign-in interface. Separate /preview URLs accept only known synthetic records. The sign-in form does not consume the return parameter or establish an identity.
- Use the public /gallery as the reviewer entry. Product reviews, learning progress, admin learning, provider recovery and verification remain optional. No new service or framework dependency was introduced.
- Reuse authored scenario cases and control references. Permission state, receipt, proposed remediation, analytics and retest output are explicitly fictional. Operational security testing and device access belong to future phases.
