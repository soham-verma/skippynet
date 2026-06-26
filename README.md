# SkippyNet

Auto-skip intros, recaps, and credits on Netflix. Jump to the next episode the instant the button appears.

## Install

- **Chrome / Edge / Brave:** load `dist/skippynet-chrome-v*.zip` unpacked, or grab the latest build from [GitHub Actions artifacts](https://github.com/soham-verma/skippynet/actions) / [Releases](https://github.com/soham-verma/skippynet/releases).
- **Firefox:** install from [AMO](https://addons.mozilla.org/) when published, or sideload `dist/skippynet-firefox-v*.zip`.

## Build locally

```bash
bash scripts/build.sh
```

Packages are written to `dist/`:

- `skippynet-chrome-v<version>.zip`
- `skippynet-firefox-v<version>.zip`

## Development

Load the extension unpacked from the repo root:

- **Chrome:** use `manifest.json`
- **Firefox:** temporarily rename or symlink `manifest-firefox.json` to `manifest.json`, or load from `dist/firefox/` after running the build script

## Privacy

SkippyNet makes no network requests and collects no data. Toggle preferences are stored locally via `storage.sync`.

Homepage: https://sohamverma.com/skippynet
