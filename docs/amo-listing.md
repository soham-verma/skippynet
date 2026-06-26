# SkippyNet — AMO Store Listing

## Extension name
SkippyNet

## Summary (≤ 250 characters)
Skip intros, recaps, and credits on Netflix automatically. Jump to the next episode the instant the button appears — no waiting, no countdowns.

---

## Full description

**Netflix, but faster.**

SkippyNet watches for Netflix's skip prompts and acts on them the moment they appear — before you even reach for the mouse.

**What it does:**

- **Skip Intro** — clicks the "Skip Intro" button instantly when it appears
- **Skip Recap** — skips "Previously on…" recaps automatically
- **Skip Credits / Outro** — advances past end credits without waiting
- **Auto Next Episode** — clicks "Next Episode" the instant it shows up, eliminating Netflix's built-in countdown delay
- **Dismiss "Still Watching?"** — auto-confirms so playback never pauses

Every feature is individually toggleable from the extension popup. Your preferences sync across devices via Firefox Sync.

**Privacy first.** SkippyNet makes zero network requests and collects no data whatsoever. It reads nothing about what you watch. It stores only your toggle preferences locally (and via Firefox Sync if enabled). Full privacy policy: https://sohamverma.com/skippynet#privacy

**Open and lightweight.** The entire extension is ~6 KB. No trackers, no analytics, no ads, no external dependencies.

---

## Category
Entertainment

## Tags
netflix, skip intro, next episode, productivity, video, streaming

## Homepage URL
https://sohamverma.com/skippynet

## Support / bug reports URL
https://sohamverma.com/skippynet

---

## Privacy policy (for AMO submission form)

SkippyNet does not collect, transmit, or store any personal data.

- No browsing history is read or recorded.
- No data about what you watch on Netflix is collected.
- The only data stored is your toggle preferences (on/off for each skip feature), saved locally via the browser's built-in `storage.sync` API. If Firefox Sync is enabled by the user, these preferences sync across that user's own devices.
- No analytics, crash reporting, or telemetry of any kind is included.
- No third-party scripts or external resources are loaded at runtime.

Full privacy policy: https://sohamverma.com/skippynet#privacy

---

## Permissions justification (for AMO reviewer notes)

| Permission | Reason |
|---|---|
| `storage` | Save user's toggle preferences (which skip features are enabled) |
| `tabs` | Read the active tab URL in the popup to show whether the extension is active on the current page. The tab URL is never transmitted anywhere. |
| `host_permissions: *.netflix.com/*` | Inject the content script only on Netflix watch pages |

No other permissions are requested.

---

## Submission checklist

- [ ] Source code submitted (required if minified — ours is plain readable JS, no build step)
- [ ] Screenshots uploaded (1280×800 or 640×400 recommended)
- [ ] Privacy policy URL filled: https://sohamverma.com/skippynet#privacy
- [ ] Homepage URL filled: https://sohamverma.com/skippynet
- [ ] Category: Entertainment
- [ ] Tags added
- [ ] Version: 1.0.0
- [ ] Extension ID: skippynet@sohamverma.com
