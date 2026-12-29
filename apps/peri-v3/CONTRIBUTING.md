# Contributing

## Translation corrections

We welcome corrections of the translations. Most of them are made with AI, so
a mistake or an unnatural phrase is possible, and a check by a native speaker
helps a lot. The app marks these languages with an "AI" tag in the language
menu.

We add new languages ourselves. If you miss yours, open an
[issue](https://github.com/IraSoro/peri/issues).

### How to correct a translation

1. Open the file of your language in
   [`src/translations`](./src/translations). The files are named with the
   language code, for example `fr.ts`. [`en.ts`](./src/translations/en.ts) is
   the original.
2. Change the texts.
3. If you are a native speaker and have checked the whole file, say so in your
   pull request, and we will remove the "AI" tag.
4. Make a pull request. See [BUILDING.md](./BUILDING.md) if you want to check
   your changes in the app first.

If you don't want to edit files, open an
[issue](https://github.com/IraSoro/peri/issues) with the wrong text and your
suggestion.

### Guidelines

- Keep the meaning of the original text and the same words for the same things.
- Keep the names in `{{...}}`, such as `{{count}}`, as they are.
- Keep the line breaks (`\n`).
- Keep capital and small letters as in the original where your language allows.
