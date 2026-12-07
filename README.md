# SecZero — Shop. Secure. Explore.

SecZero is a local electronics storefront and web-security education project. Phase 3 adds a browsable collection, a temporary bag, mock checkout and educational case studies to the Phase 2 foundation. The independent Supabase database-read gate from Phase 2 remains open. [Phase 3 review](docs/phase-03/README.md) · [Phase 2 verification](docs/phase-02/verification-report.md)

## Run locally

Use Node 24 LTS and npm. The tested Node version is in `.nvmrc`. Open a terminal at the root containing `package-lock.json`, then run:

```sh
npm ci
npm run dev
```

Open [the local store](http://127.0.0.1:3000). Visit [the catalogue](http://127.0.0.1:3000/shop), [Security Center](http://127.0.0.1:3000/security-center), or [preview directory](http://127.0.0.1:3000/gallery) for synthetic account, admin and case records. Put an item in the bag before opening the checkout preview. Reloading clears the bag and receipt. These pages run with blank database settings. Stop the server with Ctrl+C. To preview the production build run `npm run build`, then `npm start`. For a port conflict pass `-- --port 3100` to the dev or start script. Playwright reserves port 4173 and manages its own production server.

In Windows PowerShell, `npm.cmd` works when script execution policies prevent running npm.ps1. An existing Node 24 installation can be selected by placing its bin directory first on this terminal's PATH. On this machine the bundled runtime can be selected with:

```powershell
$env:Path = "$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;$env:Path"
node --version
```

The installed Windows npm launcher may select its adjacent older Node when invoked directly. For that installation use `node 'C:/Program Files/nodejs/node_modules/npm/bin/npm-cli.js' ci` or the corresponding `run dev` command after selecting Node 24. A normal matched Node 24/npm installation uses the ordinary commands above. Use one npm lockfile and resolve engine or peer mismatches before installation.

## Configure a development database

Copy `.env.example` to `.env.local` if the destination is absent. On PowerShell use `if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }`. On a POSIX shell use `test -e .env.local || cp .env.example .env.local`. Enter settings in a local editor. Never send their values in chat or screenshots.

Use a dedicated, authorized development target. Fill its project origin and publishable key and set `SECZERO_SUPABASE_MODE` to `local` or `hosted-development`. The public key identifies the application to the Data API. Database privileges and RLS determine what it may read. The checker does not need an elevated key or a database password. After the owner has applied the reviewed disposable fixture to that development target, run `npm run check:supabase`. A successful result confirms one expected row. An unset or invalid configuration exits nonzero before sending a request. [Setup, proposed fixture and cleanup](docs/phase-02/environment-and-supabase.md)

## Verify

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
npm run check:repo
npm run verify
```

The browser download is needed only if a compatible Chromium browser is unavailable. To use an installed Chrome set `SECZERO_BROWSER_PATH` to its executable for the current shell. For example, on this Windows machine use `$env:SECZERO_BROWSER_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'`. On POSIX use `export SECZERO_BROWSER_PATH=/path/to/chrome`. The E2E command expects a production build. The aggregate verify command builds and starts its own test preview. Supabase connectivity has its own explicit gate. On a registry failure, keep TLS verification enabled and use a permitted network connection.

[Phase 1 prototype](design/phase-01/index.html) · [Phase 2 documentation](docs/phase-02/README.md) · [Phase 3 results](docs/phase-03/verification-report.md) · [Phase 4 handoff](docs/phase-03/phase-04-handoff.md)
