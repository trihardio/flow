# The Claude helper

Back to [[HOME]] · Related: [[notes/shell]] · [[notes/finance-day]] · [[notes/weekly-plans]] · [[notes/money-flow-goals]] · [[notes/health]] · [[notes/navigation-settings]] · Code: [[notes/code-map#Claude helper]]

A small chat at the bottom right (2 January 2027). Rassam's words: "Quickly add a Claude connection to the app. I can just type or like speech to the text. It's like a chatbot on the bottom right, and it's small … I don't have to do those things manually myself. The AI would do that for me." Out in 1.3.3. To go back: "load before_ask_claude" and take the `tools/ask/test.mjs` line out of `tools/check.sh`; leave `electron/ask.cjs`, which `main.cjs` loads and which does nothing by itself.

## What it does
- One message, several entries. Each is checked, filed where the app already keeps its kind, and listed in the chat with where it went and one Undo for the message.
- | He says | It becomes | Where |
  |---|---|---|
  | money spent, today or before | expense | Finance, that day |
  | money that came in | income | Finance, that month |
  | a cost still to come | planned expense | Finance, Weekly expenses' Planned |
  | something to do | to-do (once, daily, weekdays, weekly) | Health |
  | something with a start and an end time | event | Health, the week |
  | "save 20 million for Japan" | savings goal | Finance, Goals |
  | a big aim / a goal under it | project / project goal (ticked or counted) | Health, Projects |
  | a quote | quote | Health, Quotes |
- "On Sunday I want to do X, it costs Y" is a planned expense and a to-do. An expense dated after today is filed as a plan.
- **Achievements**: Flow has no place to add one. Health's Awards are worked out from what is logged (`hlAwards`), so Claude says that and offers a project goal instead.
- An amount, day or project that is missing or unclear is asked for, never guessed; what is clear is added meanwhile.
- **It only adds.** There is no action that changes or deletes an entry. Undo removes only what that message added; a savings goal with money put in since, or a project with other goals since, stays and is named.
- Not in it: trades, debts, subscriptions, the shopping list, money put into a savings goal.

## What is sent, and what never is
- `electron/ask.cjs` makes the whole request: his messages in this chat, Claude's own answers to them, today's date, IDR or MYR, and fixed instructions. **Nothing saved goes along**: no entries, no names of goals or projects, no account name. A project is matched by name in the page (`askPutHealth`); when it isn't found, he is shown his projects and Claude only hears that there was no match (`say` / `tell`).
- Sending anything more (names of existing goals, for example) needs his yes first, told exactly what would go.
- The chat is kept in memory only: gone when the app is closed or the account changed. At most the last 16 turns are sent.

## The connection
- His own Anthropic API key, typed in Settings › Claude. Why not his Claude plan: Anthropic does not let other apps use a claude.ai login; an app must use an API key (read 2 January 2027 on code.claude.com, "Legal and compliance"). Max, Ultra and Team plans include monthly API credits that can pay for the key's use, claimed on claude.ai › Settings › Billing; Pro and Free do not.
- The key is encrypted by the system (`safeStorage`, the Keychain) in `claude-key.bin` in the data folder. It is in no export, backup or git, is never handed back to the page, and is only opened when a message is sent. The app is signed ad hoc, so after an update the Mac may ask once whether Flow may use its Keychain item. One key for the whole computer, whichever account is in.
- No key: no request at all, and the chat says what is missing. Other accounts and friends see the button and nothing else.
- `ASK_MODEL` in `ask.cjs` is `claude-opus-5-6`, at low effort. **Waiting for him: which model.** Reckoned, not measured: 1 to 2 US cents a message on Opus 5.6, about a fortieth of that on `claude-haiku-5-5`. Opus 5.6 means Anthropic keeps messages for 30 days.
- The answer comes back as JSON held to a schema (`SCHEMA`), and the page checks it again (`askRead`). One request per message.

## Speaking
- The microphone button starts the Mac's own Dictation in the box (`Menu.sendActionToFirstResponder("startDictation:")`, the Edit menu's Start Dictation). The system listens and types, so Flow needs no microphone permission. Dictation has to be on in System Settings › Keyboard (it was on his Mac). Windows has no such button; Win+H does the same there.

## In the code
- Shell: `ask.cjs` (the request and its answer), `askKeep` / `askForget` / `askSend` / `askDictate` in `main.cjs`, `window.flowAsk` in `preload.cjs`.
- Page: `askRead`, `askPutFin` / `askTakeFin`, `askPutHealth` / `askTakeHealth` (plain functions, tested), `askFile` / `askTake`, `AskClaude` (button and chat), `AskKey` (Settings).
- Health's entries belong to `HealthApp` while it is on screen, so it hands its way in to `askHub.health`; otherwise `askHealth` reads and writes the store. Writing the store while Health is open would be lost at its next save.
- The button has the calculator's look and stands above what is in the corner already (`on-year`, `on-trade`, `body.ask-up`).

## Checked
- `node tools/ask/test.mjs` (part of `npm run check`): hand-written answers through the app's own functions, Undo back to the exact start, what can't be used, what is sent. No request.
- `tools/perf` journeys `ask` (finance) and `asksides` (Health, crypto), with `--ask`: a stand-in for Claude; stills in both looks.
- The real shell, hidden, in a throwaway folder: key kept encrypted, sent, refused by Anthropic (a made-up key), removed.
- **Not checked** (2 January 2027; no key had been saved on his Mac yet):
  - A real answer from Claude. Anthropic turned the made-up key away before reading the request, so the model's name, the schema, the effort setting and how well it understands him are all unproved. A request it refuses shows as "The answer couldn't be used" (`askAnswer`: any other status is `again`), which hides the reason: print the status and message there while looking for it.
  - The microphone button: that the Mac has the command was checked, not that words arrive in the box.
  - The real Keychain: the test ran with a stand-in for it. Whether the Mac asks after an update is an expectation, not something seen.
  - The cost per message: reckoned from the length of the request. The true figure is in the Console after a few messages.
  - Windows, and lag when the chat opens or closes (stills only, no timing).
- **Known limit**: a plan ticked as done becomes an expense of its own, so Undo in the chat no longer takes that expense away, though it says "Taken back".
