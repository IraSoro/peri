# peri-v3

A period tracker. Apps run inside a platform shell and use an SDK. Predictions
come from algorithms. Dependencies and versions: `package.json`.

## Commands

Run in `apps/peri-v3`. All of them must pass before you say a task is done.

```bash
pnpm exec prettier --write src
pnpm exec tsc -b
pnpm exec eslint src
pnpm vitest run
pnpm build
```

When you touch dates, also run the tests in other time zones:
`TZ=America/Los_Angeles pnpm vitest run` and `TZ=Pacific/Auckland pnpm vitest run`.

A DOM test starts with `// @vitest-environment jsdom` and is named
`*.dom.test.tsx`.

## Folders in `src`

```plain
main.tsx, App.tsx    start of the app and the provider tree
host/                the platform: our shell around the apps
  shell/             what is around the apps: the layouts, header, footer, pager, alerts and the settings menu.
                     `host/hooks.tsx` must not reach a file that imports it back (a loop breaks hot reload): that is why `headerContext.ts` is apart
  slots/             places the host fills with content that is known only at run time, such as an app or a page of apps
  flows/             sequences of pages that lead the user through a task, such as the first run
  types.ts           the data the host keeps in `host.data` of the config
  bootstrap/         what the app adds to the services at start. `migrate.ts`: the built-in apps, algorithms and pages, set on the store's `migrate` event. `bootstrap.ts`: starts the parts in order, called by `main.tsx`. `ErrorScreen.tsx`: the screen when the start fails
  hooks.tsx          host hooks (alerts, footer loader, settings, export and import)
  dev/               debug tools, not in a build: `useDev()` for the Developer part of the settings, `?preset=<name>:<count>:<variation>` or `VITE_DEV_PRESET` in `.env.local` (the address wins)
sdk/                 the public API for apps: hooks and define functions
  apps/ algorithms/ cycles/ predictions/ shared/
apps/                the built-in apps
algorithms/          the built-in algorithms
translations/        the texts of the app in every language, and the i18next setup
services/            low-level services and the store, trusting, no permissions
  <name>/           `impl.ts`: what the service does, importing it starts nothing. `service.ts`: the shared instance the app imports
ui/                  shared UI parts (buttons, dialog, accordion, ...)
  icons/             our own icons, React components colored with `fill-*` and `stroke-*` classes
utils/               small helpers with no knowledge of the app, such as dates, class names and files
assets/              images
```

Imports point one way. ESLint checks this (`no-restricted-imports` in
`eslint.config.js`), so do not work around it:

- `utils` and `ui` import nothing from `host`, `sdk`, `services`, `apps`,
  `algorithms` or `translations`.
- `sdk` imports only `services` and `utils`.
- `apps` and `algorithms` import `sdk`, `ui`, `utils` and the host hooks
  (`@/host/hooks`). Never `services`, the host shell or the host pages, or another app.
  Code that two apps need is copied, it does not go to the SDK.
- Every folder is a unit that can move to its own package later.

Put something in the SDK only when it is common to apps. Code that one app needs
lives next to that app, even if another app has a similar copy.

## Imports

Sorted by ESLint (`simple-import-sort`), a blank line between the groups: files
that only run (css), packages, `@repo/*` packages, our code (`@/`), parent
folders (`../`), the current folder (`./`). Run `pnpm exec eslint --fix src`.
No barrel or `index` files.

## Texts

- Screens take their texts from `useTranslation()` of `@/translations/i18n`.
  `ui` parts get them as props. Only `translations` imports `i18next`.
- Every language has every key, `tsc` checks it against English. There is no
  fallback for a missing text.
- Error messages stay in English. So does the error screen of the start: the
  saved language may be unknown.

## Apps

```plain
apps/<Name>/
  App.tsx          the app component, short, and the define call at the bottom
  manifest.ts      id, name, version (permissions for a community app)
  components/      the parts of the screen
  domain/          rules and calculations, plain functions without React
  hooks/           hooks of the app, only when there are several
  settings.ts      the app's own settings on top of useAppData
```

- `App.tsx` reads SDK hooks, throws `NoDataError(message)` when it has nothing
  to show, passes the data down, and registers itself at the bottom:
  `void defineInternalApp(manifest, { component })`.
- `manifest.ts` is separate so the default config can import it without
  registering the code.
- Name a file in `domain/` after what it works on (`periods.ts`, `cycles.ts`),
  not after the kind of code (not `utils.ts`, `model.ts`, `helpers.ts`).
- The id of an app is in its `manifest.ts`.

## Algorithms

```plain
algorithms/<name>/  algorithm.ts, manifest.ts, algorithm.test.ts
```

- One algorithm predicts one type, the one its manifest declares in `type`. The
  types are the closed `PredictionType` enum in
  `packages/config-schema/schemas/config-v2.schema.json`.
- The input and output of `run` are in `src/sdk/algorithms/types.ts`.
- It registers itself: `void defineInternalAlgorithm(manifest, { run })`.
- Each algorithm is a separate unit. Shared code is copied, not imported from
  another algorithm.
- Predictions are stored in the config and recalculated at start and when the
  cycles change. A late period leaves predicted days in the past, so an app that
  shows them must handle that (see `adjustForDelay` in Calendar).

## SDK

The hooks and their permissions are in `src/sdk/*/hooks.ts`, read them there. The
rules that are not obvious from the code:

- All dates in the SDK are local `Temporal.PlainDate`. Apps never see timestamps.
- `useExpectedPeriodStart()` can be in the past when the period is late.
- A community app that calls the `useCycles` setter gets `InternalOnlyError`.
- Errors: `PermissionError`, `OutsideAppError`, `InternalOnlyError`,
  `NoDataError` (`src/sdk/apps/errors.ts`).
- Host hooks (alerts, footer loader, header button) are in `@/host/hooks`, for
  internal apps only.

## Dates

- The store and the services keep real UTC timestamps as text, for example
  `"2025-01-01T22:00:00.000Z"`.
- The SDK and the screens use local dates (`Temporal.PlainDate` on the device).
- A past day the user taps is saved as local noon, so it keeps its date in every
  time zone. Today is saved as the current moment.
- Use the functions in `src/utils/dates.ts` for conversions. Use Temporal, never
  `Date`, for date logic.

## Code style

- Functions have a block body with an explicit `return`, even one-liners.
  Arrow functions. Inline a helper that is used once.
- Comments are short and plain, and say why, not what. JSDoc on exported things.
- No `enum` (`erasableSyntaxOnly` is on). Use a union of strings.
- Name things after what they are. A name that says "always" must always do it
  (`adjustForDelay`, not `delayedPredictions`).

## Tests

A test is a cost: every test must be kept up to date. Write one only when it
protects against a real failure. Ask before writing one: "what bug would this
test catch?" If there is no clear answer, do not write it.

Write a test when:

- a bug happened. Write the test that would have caught it
- a rule has edge cases (joining two periods, a period that must fit before the
  next cycle, the day count when a period is late)
- data could be lost or broken (saving, migrating, validating, two updates at the
  same time)
- something depends on the environment (time zones, summer time, StrictMode,
  clipboard without HTTPS)

Do not write a test when:

- it checks something obvious (a default value, data that passes through
  unchanged, a field you just set)
- it must change on every normal code change (exact wording, an order that does
  not matter, the shape of a result nobody depends on, CSS classes, markup)
- another test already covers the rule. Test each rule once, where its code
  lives
- it checks how a component looks
- it tests private details

How to write one:

- Name it by the behaviour, as a sentence ("joins two periods that the day sits
  between").
- One reason to fail. The smallest setup that shows the problem.
- Test dates in other time zones.

Do not delete tests on your own. List the candidates with the reason and wait for
the owner. After deleting, remove empty `describe` blocks and unused imports.

## Working rules

- Do not commit, push or open a pull request unless asked.
- Ask before adding a dependency. Do not start a dev server, the owner runs one.
- Discuss before coding when a change affects names, structure or the public
  SDK. Small, clear requests can go ahead.
- When you change a folder, an SDK rule, a command or a rule in this file, update
  this file in the same change.
- Do not keep code that nothing uses. Do not add a parameter "just in case".
