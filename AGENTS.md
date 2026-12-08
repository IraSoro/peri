# Peri monorepo

pnpm workspace with Turborepo.

| Path                     | What it is                                                                        |
| ------------------------ | --------------------------------------------------------------------------------- |
| `apps/peri-v3`           | The new app (React 19, Vite). Active work. Has its own `AGENTS.md` with the rules |
| `apps/peri-v2`           | The released app (Ionic, React 18). Has its own `AGENTS.md`                       |
| `packages/config-schema` | The JSON schema of the stored config and its generated types                      |
| `packages/design-tokens` | Design tokens shared by the apps                                                  |
| `docs`                   | Any documents about the project                                                   |

Read the `AGENTS.md` of the app you work in. Its rules come first for that app.

## Commands

Run them from the root, or `pnpm exec` / `pnpm <script>` inside the package.

- `pnpm build`, `pnpm test`, `pnpm lint`, `pnpm typecheck`, `pnpm fmt:check`: run through Turborepo for all packages
- After a change in `packages/config-schema` run `pnpm build` there. `dist/` and `generated/` are committed

## Rules for everyone

- Do not commit, push or open a pull request unless asked.
- Put plans in `docs/`. Do not commit a plan unless asked.
- Ask before adding or upgrading a dependency.
- Do not start a dev server. The owner runs one.
- Do not edit generated files by hand (`packages/config-schema/generated`, `dist`).
- Keep changes small and on topic. Do not reformat or rename code you were not asked to touch.
- When you change the repo map, a command or a rule here, update this file in
  the same change.
- When a rule here is wrong or missing, say so and propose a change to this file, do not work around it.
