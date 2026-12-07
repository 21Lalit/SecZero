# Local Git and repository workflow

**During implementation** this shared checkout acquired a local history. The foundation work issued no add, commit, fetch or push command. The [final hygiene review](evidence/repository.txt) records the number of reachable revisions, index paths and working files inspected.

At initial inspection, main was unborn and a remote named origin was configured. The inspection printed only its name. At final review, main tracked origin/main. New commits or remote changes require owner authorization.

Use main for reviewed changes. Once a baseline exists, branch from it with `git switch -c phase/02-foundation` for further bounded changes. Before a local commit, inspect `git status --short`, run `npm run check:repo`, stage only the reviewed paths, inspect `git diff --cached --stat` and rerun the check against the index. Separate design provenance and framework foundation in logical commits. No develop branch is required.

At a later authorized GitHub setup, create a private repository with no initial files. For a checkout without a remote, `git remote add origin <owner-approved-SSH-URL>` connects it. This checkout already has an origin, so first confirm its intended destination privately. Never embed credentials in a remote URL. A first push needs separate authorization.

The hygiene checker examines tracked index blobs, plus tracked and nonignored untracked working files. It reports paths and outcomes, screens remote URLs in memory and checks inherited SHA-256 values. It also examines generated client JavaScript if present. No history existed to scan during preflight. The pattern scan cannot establish that arbitrary high-entropy text is harmless. Binary screenshots receive visual review; raw local environment values stay ignored and outside evidence. To handle a future finding, identify the path privately, revoke or rotate compromised material and agree on any subsequent history repair with the owner.
