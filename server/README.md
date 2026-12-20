# Ask Bagha server

<!-- Server switched on 20 Dec 2026, once the three GitHub secrets were added. -->

A tiny Cloudflare Worker that answers Ask Bagha questions with Claude. The Claude key stays here, never in the app.

- `bank.json` is every phrase Bagha may use, built from `src/content.ts` and `catalogue.json` by `build-bank.mjs`.
  Status: `checked` (family confirmed), `app` (in lessons, not confirmed), `draft` (first guess).
- Answers that match a phrase always use the family's own spelling. Anything else comes back as `guess` or `unknown`,
  and the app labels it "Bagha's best guess · not checked yet".
- Deployed by `.github/workflows/server.yml` once these GitHub secrets exist:
  `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `ANTHROPIC_API_KEY`.
- After the first deploy, put the worker's address (https://bagha-ask.<your-name>.workers.dev) in `src/ask.ts` as `ASK_URL`.
