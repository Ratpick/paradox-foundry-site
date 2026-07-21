# Release 1 Netlify Preview Instructions

**Task:** PARADOX-FOUNDRY-RELEASE-1-NETLIFY-PREVIEW-001  
**Branch:** `codex/release-1-contract-v1`  
**Local rollback commit:** `07c9f84f61110b4bbe98630e95d5e89b61e5a0cc`  
**Scope:** non-production preview only

## Current state

No Netlify CLI, `.netlify/state.json`, connected site or existing pull request was available in the working copy. No account was connected and no production setting was changed.

## Exact repository configuration

The repository root contains `netlify.toml` with:

- build command: `npm run build`;
- publish directory: `.next`;
- `deploy-preview` and `branch-deploy` contexts using the same build command;
- `NEXT_TELEMETRY_DISABLED=1`;
- no explicit Next.js plugin, new dependency, function, form, analytics or other infrastructure.

Netlify’s current Next.js adapter is automatically configured for supported Next.js projects. Do not pin or add `@netlify/plugin-nextjs` for this preview.

## Approved connection/deploy sequence

1. In Netlify, connect the existing `Ratpick/paradox-foundry-site` repository only after Patrick approves the account-level connection.
2. Keep the production branch unchanged; do not select `codex/release-1-contract-v1` as the production branch.
3. Enable Deploy Previews for pull requests. Do not use a production deploy or a production-domain alias.
4. Push the existing branch and open or update a pull request against the existing base branch. Do not merge it.
5. Wait for the generated Deploy Preview URL in the pull request. The expected form is `https://deploy-preview-<number>--<site>.netlify.app`.
6. Before sharing the URL, set Project configuration → Access & security → Visitor access → Password Protection to **non-production deploys only**, using Netlify team login or a controlled password.
7. Record the exact protection mode, scope, preview URL, pull-request number, deployed commit SHA and build log result.
8. Run the route, 390px mobile, keyboard/focus, 404-boundary and Edition 0 checks against the preview URL.
9. If the preview must be withdrawn, close the pull request or remove only the preview deploy. Do not change the production branch or domain.

## Release 1 checks to repeat on the preview

- `/`, `/principia`, `/ludus`, `/engine`, `/about`, `/privacy` → 200;
- `/evidence`, `/research`, `/magazine`, `/ecosystem`, `/engage` → 404;
- Edition 0 action → `/principia#edition-0`;
- four-item navigation remains present;
- 390px viewport has no horizontal overflow;
- neutral grid/no-pattern state remains active;
- no private report, source path or annex is reachable;
- no analytics, forms, newsletter tooling or new infrastructure appears;
- production domain and production branch remain untouched.

## Reference documentation

- Netlify Next.js setup: https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
- Netlify Deploy Previews: https://docs.netlify.com/deploy/deploy-types/deploy-previews/
- Netlify preview password protection: https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/
