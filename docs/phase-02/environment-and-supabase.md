# Development environment and Supabase

**Connection status at preflight: BLOCKED.** The checkout contained no local environment file or designated database target. Docker's client was on PATH. The Supabase CLI was absent from PATH. The proposed fixture has not been applied. The execution record for package installation, environment validation, request dispatch and the A06 result belongs in the [verification report](verification-report.md).

## Choose a development target

Use a dedicated, disposable Supabase project for SecZero. Prefer a local project when the owner permits starting services. A hosted project requires an owner-authorized development target and separate permission for any schema change. Installing the JavaScript packages and rendering the application can proceed independently.

**Local.** With a compatible Docker runtime and stable CLI available, initialize a fresh local project in a separate disposable directory. Use the CLI's `supabase init` and `supabase start` in that directory after confirming local-only network binding. Keep the startup output private because it contains credentials. Retrieve the local API URL and **publishable** key. Use the local Studio SQL editor to apply the reviewed fixture in this disposable instance. Stop that local project with `supabase stop` when finished. [Official local development guide](https://supabase.com/docs/guides/local-development/cli/getting-started)

**Hosted.** The owner may select an existing dedicated Free development project or create one in their own Free organization. Confirm the project's organization, plan and available free-project slot in the dashboard. The pricing page checked on 5 December 2026 lists $0 per month, two active Free projects, 500 MB database storage, 5 GB egress, and pausing after one week of inactivity. Recheck the plan before provisioning. This repository contains no provider-account or billing automation. [Supabase pricing](https://supabase.com/pricing)

## Configure the application

The local checker also requires an explicit target selection. Set `SECZERO_SUPABASE_MODE=local` for a loopback origin or `SECZERO_SUPABASE_MODE=hosted-development` for the owner's dedicated HTTPS development project. This value is server/operator configuration. It is absent from the browser configuration contract.

1. In the repository root, copy `.env.example` to `.env.local` **only if the local file is absent**. In PowerShell use `if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }`. In a POSIX shell use `test -e .env.local || cp .env.example .env.local`.
2. Open that ignored file in a local editor. Set `NEXT_PUBLIC_SUPABASE_URL` to the chosen development API origin and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to its publishable key. Use HTTPS for hosted development. Plain HTTP is for local loopback. For hosted projects, the project's **Connect** dialog provides the URL, and **Settings → API Keys** identifies its publishable key. Keep project-specific values out of chat, screenshots, command arguments and version control. [Supabase client configuration](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
3. Use the modern publishable key. A legacy-only development setup needs a publishable key provisioned by its owner or a compatible local CLI before using this contract. Secret keys, database passwords and service-role credentials have no place in these two fields. The publishable key identifies the application. An unsigned-in API client uses the `anon` role, whose effective access depends on database privileges and row-level policies. [Supabase API key types and database roles](https://supabase.com/docs/guides/getting-started/api-keys)
4. Restart the dev server after editing environment settings. Rebuild a production preview when changing public Next.js values because client references are compiled into the bundle.

## Authorize the sentinel read

The proposed SQL lives outside automatic migrations in [foundation.sql](../../supabase/dev-fixtures/foundation.sql). Review its target name and run the entire file once as the owner of the designated disposable development database. For a hosted project the owner must explicitly approve applying this fixture there. If an object named `public.foundation_probe` exists, the SQL transaction aborts. Review the existing object before any further action.

The fixture holds one constrained row. The transaction enables RLS, clears standard API-role privileges and grants the anonymous role SELECT. Its only policy permits reading the known marker row. An unexpected grant inherited from the creating role's default object privileges aborts the transaction. The object owner retains PostgreSQL ownership authority. The script changes no other tables, functions, role memberships or schema-wide grants. The development project's Data API must already expose the fixture's schema and support access by the intended role. [API grants](https://supabase.com/docs/guides/api/securing-your-api) · [Row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security)

From the application root, run:

```sh
npm run check:supabase
```

A pass requires a completed database SELECT using the publishable key without a user session, filtered to the known sentinel, and an exact expected marker. Missing configuration, transport errors, denied access, timeout, an empty result or a mismatched marker keep A06 open. Record the timestamp, local/hosted mode, success or sanitized failure, and exit code. Omit the URL, key, cookies, raw provider response and row dump. A response from the Auth API alone gives no database-read evidence.

No dynamic write-denial probe was authorized. The policy and grants can be reviewed in the proposal. To retire the fixture, the database owner should identify the dedicated development target and remove only the fixture table after it is no longer needed. The table's policy and grants go away with it. This phase includes no automatic teardown or production migration.

## SSR and access boundaries

The browser client uses public configuration when a feature requests it. Create a separate server client for each request with the request's cookie store. Supabase SSR uses cookies accessible to its browser adapter. Retain the provider's compatible cookie options and keep token values out of UI, logs and shared caches. Next.js Server Components can read cookies. The session refresh proxy handles writes at the request boundary. [Server-side client setup](https://supabase.com/docs/guides/auth/server-side/creating-a-client)

The refresh path checks claims early, propagates updated cookie values to downstream server components and returns updated cookies with their options to the browser. Preserve cache-control headers supplied by the SSR adapter on any refreshed response. A future protected operation must verify claims or user identity and authorize the specific action and object server-side. Role-specific grants and RLS enforce the database boundary. Creating a client or refreshing cookies grants no access to a customer account or admin function. [Supabase SSR guidance](https://supabase.com/docs/guides/auth/server-side) · [SSR adapter interface](https://github.com/supabase/ssr/blob/main/src/types.ts)

The only proposed database shape is the fixture above. Generate types from the approved development schema when it exists. Commerce tables, customer identities and persistent account flows remain assigned to Phase 4.
