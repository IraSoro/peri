<p align="center">
  <img src="./src/assets/logo-lockup-transparent.webp" alt="Peri" width="240" height="240">
</p>

<p align="center">
  <img src="./info/preview.webp" alt="Phase details, the home screen with the calendar, and cycle statistics" width="800">
</p>

> [!IMPORTANT]
> Peri 3 is in alpha and is not released yet. The released app is
> [Peri 2](../peri-v2/README.md).

### About the project

Peri is a period tracker. It helps you follow your cycle:

- **Status**: the current phase, the days left before your period or the delay,
  and the chance of getting pregnant.
- **Calendar**: mark your period days and see the predicted period and ovulation.
- **Cycle**: the day of your cycle, cycle and period length, and the history of
  past cycles.
- **Phase**: what happens in the current phase and the symptoms you may feel.

Predictions are estimates. Do not use them as medical advice or as birth
control.

See the [open issues](https://github.com/IraSoro/peri/issues) for a full list of
known issues.

### Why a new version

**Android rules changed.** Peri has always been an Android app: we did not have
the money to release it in the App Store. We did not publish it on
Google Play either. We are not a company, just two developers, and publishing
there takes many bureaucratic steps, while we only wanted to make a good open
source period tracker that many people can use. Then Google announced
[developer verification](https://developer.android.com/developer-verification),
which makes it harder to install apps from outside Google Play. It is being
rolled out step by step and is already active in some countries. We still want
to release native apps through Google Play and the App Store, but we don't know
when yet.

**The code was hard to extend.** Peri started as a pet project, a way for a C++
programmer to learn web development, and that made Peri 2 hard to extend. With
the experience we have now, we rebuilt the architecture in Peri 3.

**We learned more about design.** The old interface was simple, but we had no
experience in UI design. We have practised since, with a lot of help from
[Refactoring UI](https://www.refactoringui.com).

**A PWA works for both.** It lets our small team build the app once and run it
on Android and iOS, and it is easy to install. We had thought about it for a
long time and even tested a closed PWA beta of Peri 2. Then Google's new rules
appeared, and it was simpler to start the project from scratch.

All these reasons came together, so we started Peri 3 with a new tech stack and
a new design.

### Privacy

Your data stays on your device. There are no accounts and no
server. The app is a PWA, so you can install it and use it offline.

You can export your data to a file and import it back in the settings.

**Coming from Peri 2?** Export your data there, then use "Import" on the first
screens of Peri 3. Your cycles are moved over, the settings are not.

### Supported languages

You can find the list of languages and their translation files in the
[translations](./src/translations) folder.

### How to build

You can find the full instruction about the project building in
[BUILDING.md](./BUILDING.md) file.

### Contribution

We welcome corrections of our translations. You can find the instructions in
[CONTRIBUTING.md](./CONTRIBUTING.md) file.

The rules of the code and its folders are in [AGENTS.md](./AGENTS.md).

### Thanks for noticing our project

[![MadeWithReactJs.com shield](https://madewithreactjs.com/storage/repo-shields/5322-shield.svg)](https://madewithreactjs.com/p/peri/shield-link)
