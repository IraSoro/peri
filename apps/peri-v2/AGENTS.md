# peri-v2

The released Peri app: Ionic and Capacitor (Android), React 18. Dependencies and
versions: `package.json`. It is a separate app from `peri-v3`, so the rules in
`apps/peri-v3/AGENTS.md` do not apply here.

## Commands

Run in `apps/peri-v2`.

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm test
pnpm build
```

Building the native app: `BUILDING.md`. Adding a translation: `CONTRIBUTING.md`.

## Folders in `src`

```
pages/    the screens
modals/   the dialogs
state/    the context and the cycle calculations
data/     stored data and its types
utils/    helpers and the translations (`utils/translations/`)
tests/    all the tests, one file per feature
theme/    styles
```

## Working rules

- Do not commit, push or open a pull request unless asked.
- Ask before adding a dependency. Do not start a dev server, the owner runs one.
- When you change the folders or a command here, update this file in the same
  change.
