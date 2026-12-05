# Toolchain manifest

The Windows review used build 26200 (25H2), Windows PowerShell 5.1.26100.9818, Git 2.53.0.windows.1, Node **24.19.0**, npm **10.2.4** and installed Chrome **158.0.8127.37**. The machine default Node 20.11.1 was bypassed in the process PATH. Docker CLI 29.6.1 was present; its engine endpoint was unavailable. Supabase CLI was absent from PATH.

| Direct package | Resolved version |
| --- | --- |
| next, @next/eslint-plugin-next | 16.5.0 |
| react, react-dom | 19.3.1 |
| typescript | 5.9.3 |
| tailwindcss, @tailwindcss/postcss | 4.3.5 |
| postcss | 8.5.34 |
| eslint / @eslint/js / typescript-eslint | 10.16.0 / 10.0.1 / 8.74.0 |
| globals / prettier | 17.15.0 / 3.10.2 |
| @supabase/supabase-js / @supabase/ssr / server-only | 2.120.0 / 0.12.7 / 0.0.1 |
| @playwright/test / @axe-core/playwright | 1.65.2 / 4.14.1 |
| @types/node / @types/react / @types/react-dom | 24.19.4 / 19.3.3 / 19.3.0 |

The single npm v3 lockfile records transitive versions and integrity hashes. Next's stable metadata requires Node >=20.9, supports React 19 and accepts Playwright >=1.51.1. The installed SSR package requires Supabase JS ^2.114.0. TypeScript ESLint 8.74.0 supports ESLint 10 and TypeScript >=4.8.4 and <6.1.0. TypeScript 5.9.3 fits that range. The foundation uses App Router, the Next 16 proxy convention, the Tailwind 4 PostCSS plugin and direct ESLint CLI. Production build, strict route typegen and browser verification have separate evidence.

## Compatibility sources reviewed 5–6 December 2026

- [Node release schedule](https://nodejs.org/en/about/previous-releases) and [Next installation](https://nextjs.org/docs/app/getting-started/installation)
- [Next App Router foundations](https://nextjs.org/docs/app/getting-started) and [Next ESLint rules](https://nextjs.org/docs/app/api-reference/config/eslint)
- [Tailwind installation](https://tailwindcss.com/docs/installation) and [Next PostCSS setup](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [ESLint support policy](https://eslint.org/version-support/) and [TypeScript ESLint compatibility](https://typescript-eslint.io/users/dependency-versions/)
- [Supabase server-side auth](https://supabase.com/docs/guides/auth/server-side), [Next client setup](https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs&router=app) and [pricing](https://supabase.com/pricing)
- [Playwright installation](https://playwright.dev/docs/intro) and [Git reference](https://git-scm.com/docs)

Initial registry access required sandbox approval. The first graph selected ESLint 9 and reported its end of support. Installing ESLint 10 over that graph produced ERESOLVE. A clean manifest-only resolution selected the compatible official Next plugin, ESLint 10 and TypeScript ESLint, without bypassing peer checks. npm's registry audit of the final resolved lock reported zero known vulnerabilities at resolution. That observation is time-specific.
