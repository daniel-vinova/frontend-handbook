# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single **Docusaurus 2** static site ("Frontend Vinova"): docs + blog. There is no backend, database, or auth. Scripts live in `package.json`; setup is in `README.md`.

- Package manager: use **yarn** (README-recommended; `yarn.lock` is the source of truth). A `package-lock.json` also exists, so yarn prints a harmless "package-lock.json found" warning — ignore it. Don't mix `npm install` and `yarn`.
- Dependencies are refreshed automatically by the startup update script (`yarn install --frozen-lockfile`); no manual install needed.
- Run the dev server with `yarn start` (Docusaurus dev server on port 3000). In this headless VM, start it as `yarn start --host 0.0.0.0 --port 3000`; the `--open` browser behavior is a no-op.
- Build: `yarn build` (output in `build/`). Note `onBrokenLinks: "throw"` in `docusaurus.config.js`, so broken internal links fail the build.
- Lint/tests: there is **no ESLint config and no test framework**. The closest checks are `yarn typecheck` (runs `tsc`) and `yarn build` (validates links).
