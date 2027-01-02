# The installer (DMG)

Back to [[HOME]] · Related: [[notes/shell]] · [[notes/warmup-first-launch]] · [[notes/stage]]

One area of Flow: what `npm run dmg` makes. The rules that hold everywhere: [[CLAUDE]].

## Its window: a swamp at sunset (30 October 2026)
His words: "make custom pixel art background on the dmg distribution file on mac. following the crocodile theme i want you to make a detailed swamp with a croc somewhere surrounded by trees (the forest) and a sort of sunset, though not covering the flow logo or the applications file logo. be super creative about this, look for reference images, use advanced photography skills (focus points etc)".
- Made by `node tools/dmg/swamp.mjs` (no image library: the pixels and the PNG are written by the script; seeded, so the same every run): `build/background.png` (660 × 405) and `build/background@2x.png` (1320 × 810, picked by electron-builder for Retina). Pixel art on a 220 × 135 grid, one square = 3 points.
- `package.json` › `build.dmg`: the background, icons 96, names 13, the window 660 × 405, Flow at (165, 240) and Applications at (495, 240) (icon centres, in points).
- Built like a photograph, back to front: a dithered sunset sky with lit cloud strata, the first stars and birds; the sun banded as it sets; a far canopy in haze (lighter and warmer near the sun: atmospheric perspective); two stands of bald cypress framing it (Spanish moss, a rim of sun on the edges facing it, knees at their feet); the water mirroring all of it with the sun's path; ground fog on the water; reeds and cattails at the left, lily pads, a lotus, a drifting log with a turtle at the right; fireflies in the trees; a soft vignette.
- **The point of focus is the croc**: the sun's path pools into a patch of light nearest us and the croc crosses it as a crisp silhouette (backlit, the eye catching the light, a few teeth), below and between the two icons, swimming towards Applications with its wake opening back towards Flow: the way to drag.
- **Nothing behind the icons**: where they and their names sit the water is calm (no trees, ripples or reflections, `iconAt`). The names sit on the fog bank, mid-toned on purpose, as Finder writes them black in the light look and white in the dark one: about 3.4:1 for black and 6:1 for white (the script prints both).
- References looked at: bald cypress swamps at sunset, Lospec's swamp palettes, electron-builder's DMG docs (the @2x background, `contents` as icon centres at 1x).
- **Not yet seen in a real DMG**: `npm run dmg` lays the window out through Finder, which opens a window on the screen, so it was left for him to run.

## Windows installer and the GitHub release (3 November 2026)
- His words: "update the latest app release of flow so other people can easily download it … make sure it works for windows users". `npm run win` builds `release/Flow-Setup-<version>.exe` (NSIS, x64, one click, per user, desktop and Start shortcuts; 350 MB) on this Mac, with no Wine.
- The on-device AI needs Windows' own runtime in `node_modules/@node-llama-cpp/win-x64` (fetched with `npm pack`, see README's developer part). `build/after-pack.cjs` (electron-builder's `afterPack`) takes the other system's runtime out of each app, and `electron/due-ai` out of Windows': a platform's own `files` list only adds to the shared one (tried: a Windows `files` with only exclusions packed `tools/` and `savepoints/`, 620 MB).
- Windows in the code: ⌘ / ⌥ in labels are shown as Ctrl / Alt off a Mac (`KEY_MAC`, `keyText` in `flowEl`), ⌘1–6 of the quick log also take Ctrl, the menu bar is hidden (`autoHideMenuBar`), notifications get the app's id (`setAppUserModelId`), `dueAI` answers "none" off a Mac. The timetable from a picture and the iPhone steps stay Mac-only.
- Release `v1.0.0` on github.com/trihardio/flow, assets uploaded under fixed names (`Flow-Mac.dmg`, `Flow-Windows-Setup.exe`) so the README's buttons (`releases/latest/download/…`) keep working for later versions: upload a new version's files under the same names.
- The README is the GitHub page: the swamp as a banner with FLOW in pixel letters, a sprite per app, pixel download buttons (`docs/art/*.svg`, made by `node tools/readme/art.mjs`).
- **Not tried on a real Windows PC** (none here): the build was checked by what is inside it.

## Release 1.1.0 (4 November 2026)
- His words: "check for errors, bugs, lag, ui overlapping, and inconsistencies … then update the newest and latest release to my files folder and update the github". He chose: the files go in the project's `release/` folder, version **1.1.0**.
- **The routine for a release**: `npm run check` (must pass), `sh tools/perf/hunt-all.sh` (must print "nothing found"; not while he is using the app), the version in `package.json`, `npm run dmg` and `npm run win` (into `release/`), commit and push to `main`, then the GitHub release `v<version>` with the two files under the fixed names `Flow-Mac.dmg` and `Flow-Windows-Setup.exe`.
- **4 November 2026: the repo has no release at all** (checked through GitHub's API: v1.0.0 is not public, perhaps a draft or deleted), so the README's buttons (`releases/latest/download/…`) give 404 until v1.1.0 is published with the two files.
- **Published 4 November 2026, 21:30**: v1.1.0 with both files; both buttons answer (checked). There had been no release at all before (the buttons gave 404).
- **A release from now on: `sh tools/release/release.sh <patch|minor|major|X.Y.Z> [--hunt]`** (the skill `release-github` writes the notes first; the version goes up by 0.0.1 every time unless he names another; and its last step, `tools/release/install.sh`, puts the same build in his Applications, the old one to the Trash: both his rules, 1 January 2027): `npm run check`, the version, `npm run dmg` and `npm run win`, `release/upload-<v>/` (the two fixed names, hard links, and the notes), everything committed ("Flow <v>") and pushed to main and the branch, `publish.sh`, both buttons tried. One line per step; a failing step prints its tail and stops; run again with the same X.Y.Z. It reads git's GitHub login: auto mode may ask him once to allow it.
- **`tools/release/publish.sh`** (same evening, after the buttons still gave 404 on both files): makes the release `v<version>` on main if it isn't there (set as the latest), uploads `release/upload-<version>/Flow-Mac.dmg` and `Flow-Windows-Setup.exe` under those names (replacing any of the same name) with the release notes, through GitHub's API with his own login from git's keychain. He runs it himself (`! sh tools/release/publish.sh`): auto mode won't let Claude read the login.
- The upload needs his GitHub login: auto mode refuses to read it from the keychain (and `gh` is not installed), so he uploads the two files on the release page himself, or installs `gh` and runs `gh auth login` once, after which `gh release create` can do it.

## A new install starts empty (5 November 2026)
His words: "make sure when a new user downloads my repo, it deletes my save and makes a brand new save and account". Checked what reaches somebody else:
- **Nothing of his is in the repo or the installers.** His entries live only in this Mac's `~/Library/Application Support/flow` (Windows: `%APPDATA%\flow`), which git never sees and electron-builder never packs (the app is `dist/`, `electron/`, `package.json` and the model). `public/warm-seed.json` is made of test data (no name, no class of his in it).
- **On another computer the first launch has no accounts and nothing saved**, so it opens on the login: a new account, empty sides. The only path that names an account "Rassam Mawardi" by itself needs entries saved before accounts existed (his Mac before 11 October 2026); a new install has none.
- **The one gap, closed**: the shell moved any folder called `trace` in Application Support into Flow's place (the rename of 2 October 2026). On somebody else's computer that would be another app's folder, taken as Flow's data. The move now happens only on his Mac (`OLD_OURS` in `main.cjs`: the project folder is there).

## Release 1.2.0 (5 November 2026)
- Published as v1.2.0 with `Flow-Mac.dmg` (352 MB) and `Flow-Windows-Setup.exe` (336 MB); both README buttons answer (`releases/latest/download/…`). Commit `a0ba633`. New: Show in folder, lesson folders animated, assignments from a screenshot, My classes; fixed: a new install never takes another app's `trace` folder.

## 1.2.1, built for his folder (6 November 2026)
- His words: "upload the latest and newest version of flow onto my releases folder in my mac". 1.2.0 was already on GitHub (built 5 November, 18:38); what came after it (golf range sessions, the lecturer in the week's blocks, deadlines stacked, Enter saving the class form, drag and drop on the picture readers, the forms' feet) is **1.2.1**, built into `release/` (`Flow-1.2.1-arm64.dmg`, `Flow-Setup-1.2.1.exe`) so the files GitHub serves as 1.2.0 aren't overwritten with something else. **Not on GitHub yet.**
- `release.sh` now releases a version that is built but has no tag on GitHub as it is (with no version given), instead of skipping to the next: the next "release to github" puts 1.2.1 up.
- Release 1.2.1 (10 November 2026): kept at 1.2.1 as he asked (no new version), rebuilt with that day's fixes; both download buttons work.

## 1.2.2, built on his Mac (11 November 2026)
- His words: "update installation app in my mac to the newest so i can download". `npm run check`, the version to 1.2.2 (`npm version 1.2.2 --no-git-tag-version`), `npm run dmg`: `release/Flow-1.2.2-arm64.dmg` (357 MB), shown to him in Finder. Not on GitHub until the release below.
- Release 1.2.2 (23 December 2026, "update my downloaded flow app on my mac and release update the github"): the same number, rebuilt with the e-wallet list in the picture reader; his `/Applications/Flow.app` replaced with the same build.
- Release 1.3.0 (31 December 2026, "Put in the app, save all, release"): Projects, Quotes, the moving pictures and their maker, the refine pass; his `/Applications/Flow.app` replaced with the same build, the old one in his Trash.
- Release 1.3.1 (1 January 2027, "saveall release"): the picture readers, a quote a day, goals linked to trading and finance; his `/Applications/Flow.app` replaced with the same build.
- Release 1.3.2 (1 January 2027, "Release 1.3.2"): the expenses reader rebuilt on his real screenshots, a date lost in 1.3.1's vote fixed, Health's lag fix (the other tab's); his `/Applications/Flow.app` replaced with the same build.
- Release 1.3.3 (2 January 2027): the Claude chat ([[notes/claude-helper]]); the README and the introduction no longer say that everything stays on the computer ("your saved entries" do); his `/Applications/Flow.app` replaced with the same build.
- Release 1.3.4 (2 January 2027): the finance motion and the honest empty months ([[notes/dashboard]], [[notes/year-month-panels]]); his `/Applications/Flow.app` replaced with the same build.
