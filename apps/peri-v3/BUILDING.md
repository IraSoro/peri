# How to build

You need [Node.js](https://nodejs.org) 22 or newer and [pnpm](https://pnpm.io).
Run the commands from the root of the repository.

Install dependencies:

```bash
pnpm install
```

Build the packages and the apps:

```bash
pnpm build
```

After that, you can start the development server, which is useful for quickly
testing your changes:

```bash
pnpm --filter peri-v3 dev
```

## How to check

Run these before you open a pull request:

```bash
pnpm fmt:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
