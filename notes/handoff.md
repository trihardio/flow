# Handoff: what is still open

Back to [[HOME]] · [[notes/inbox]] · Checked against the code and git on 9 November 2026: what was done since is gone from here (the 23 October stash work merged, the timetable reader, the monthly spending rule, Electron's language packs cut). Read this first next session; take each item off when it is done, and put a new one in when a session stops half way.

## Release
- 1.3.3 (2 January 2027): the Claude chat. See [[notes/claude-helper]].
- 1.3.2 (1 January 2027): the expenses reader on his real screenshots, Health's lag fix. 1.3.1 the same day: the picture readers, a quote a day, linked goals. See [[notes/installer]].

## The Claude helper (2 January 2027): out in 1.3.3
- **State**: finished but for a real answer: [[notes/claude-helper]]. To go back: "load before_ask_claude" (and take `ask.cjs` out of `electron/`).
- **Waiting for him**: an API key in Settings › Claude, and which model (Opus 5.6 now, or Haiku 5.5 at about a fortieth of the cost: `ASK_MODEL`).
- **Not checked**: a real answer from Claude, and the microphone button on his screen. Try the weekend sentence first once there is a key.

## Picture readers (1 January 2027): out in 1.3.1
- **State**: finished ([[notes/health]] "The picture readers, all of them"). To go back: "load before_better_reader".
- **Out in 1.3.2**: the expenses reader rebuilt on his three real screenshots and 32 unseen ones, and a fault of 1.3.1's own fixed (a date lost in the vote). [[notes/finance-day]].
- **Waiting for him**: whether a bank's wallet top-up should come unticked (it does now).

## A quote a day, and goals linked to trading and finance (31 December 2026): out in 1.3.1
- [[notes/health]] "A quote a day" and "Goals linked to the other sides". To go back: "load before_daily_quote".
- **Waiting for him**: the amount for "Hit my money goal" (it can be Trading › Profit or Finance › Money left).
- Not done: the project's checklist shown on the trading and finance Homes themselves (he may mean that too); smoothness on his screen.

## Projects and quotes (31 December 2026): out in 1.3.0
- **State**: finished, installed and released.
- **Start from**: [[notes/health]] "Projects and quotes"; in the code `HL_LOOKS` (data), `DgHProj` / `DgHQuote` / `Scn` (widgets), `HlProjects` (the card), `hlKimchi` / `hlIsHis` (his own project). To go back: "load before_projects".
- **Waiting for him**: the numbers in Kimchi's goals (200 sessions, 250 step days, 12 green months are Claude's guesses) and an amount for "Hit my money goal". How it looks and feels: he has not said yet.
- **Not checked**: the installed app was never opened by Claude; smoothness and battery on his 120Hz screen. If he reports lag, look at the moving pictures first (`Scn`).

## Moving pictures and their maker (31 December 2026): out in 1.3.0
- **State**: finished. [[notes/health]] "The moving pictures" and "The maker"; in the code `SCN`, `Scn`, `HlScene`, `HL_PARTS`, `hlCleanScene`. To go back: "load before_animation_maker" (it holds the refine pass).
- **Waiting for him**: how the 16 pictures and the maker look and feel; he has not said yet.
- **Not checked**: his 120Hz screen (the hidden app drew every frame, 181 in 3 seconds, with two pictures moving). The refine pass's lag run overlapped with other tests and its numbers were thrown away: `homelag` and `cards` are worth one quiet run. Midnight on trading's year list and Health's day page was never watched happening.

## Fewer buttons: passes left (4 November 2026)
He chose "whole app, in passes", keep the look ([[notes/navigation-settings]] "Fewer buttons"). Done: the command bar, the right-click menu, Home (every side), Health's week / to-dos / assignments, finance and trading day rows, the journal's trades. Left, in this order, each checked with a journey before the next:
1. Finance goals and debts rows (+, pencil, bin): a menu; the bin waits for the pointer and never leaves a hole ([[notes/navigation-settings]] "Bins"). Weekly plans' rows, subscriptions. **Ask him first**: [[notes/navigation-settings]] "Bins" says goals, debts, subscriptions and plans keep their bins in sight at his request of 30 October (left alone on 10 November 2026 for that reason).
2. Health: gym sessions, shopping lists and items, the vision board's Note / Picture, class notes' and lessons' items.
3. Trading: the month header and the calculator (gear, test levels), deposits rows, PnL analysis chips.
4. The finance month header and footer (Log, ⇄, currency, chart, wrapped): what ⌘P now covers.
5. Commands from more screens (`useCmds`): finance month (chart, wrapped, export / import), trading (calculator, deposits), Health cards (log steps on a day, sleep, gym).
Never cut what he designed by hand without asking: Home's toolbar and its morph, the Shortcuts widget, the stage, the pixel titles.

## Health animations "1:1 from finance" (asked 23 October 2026): partly done
- Done since: `.hl-cls:hover` no longer uses `filter: brightness`; the hero's rings are no longer remounted on a new day.
- Done 10 November 2026: the title has finance's pixel flicker on opening and the letter swap on another day (`titleFlick`, `.hl-title.month-big`).
- Left: the hero's tiles counting (`CountNum`); classes folding away when removed (to-dos do since 31 December 2026, `rowGo`). See [[notes/health]].

## Monthly spending rule: left to check
Done ([[notes/money-flow-goals]]), in the test data ([[notes/dev-test-data]]). Not yet seen: the light look, MYR, a backup round trip in the app.

## App size: the model (22 October 2026)
The word table was cut losslessly ([[notes/ai]]). Cutting bits is not done: every smaller build tried scored worse on the held-out notes (each with its own retrained head, `OUT=` in `tools/ai/train.mjs`):

| build | MB | expenses | goals | symbols | none | probe |
|---|---|---|---|---|---|---|
| Q8_0 (shipped) | 329 | 217/227 | 38/40 | 93/129 | 15/16 | 220/221 |
| Q6_K | 260 | 215 | 38 | 90 | 14 | 220 |
| Q5_K_M | 247 | 215 | 38 | 90 | 14 | 220 |
| Q4_K_M | 236 | 213 | 38 | 86 | - | 220 |

Not tried, the likely loss-free saving: only the word table to 6 bits, the layers kept at 8 (about -50 MB). Needs `llama-quantize` (no build found on this Mac) or a gguf-py script. Measure it the same way before shipping.

## Kept, never delete
- Branch `backup/full-app-2026-10-23`; the stashes "my local changes before health" and "main folder just before landing the merge" (both merged into `merge/full-plus-health` on 23 October 2026; kept as the record). `claude/task-mpmwih`, `claude/task-wr0r33`, `mac-timetable-scan` as they were. See [[notes/claude-memory/full-app-health-split]].
