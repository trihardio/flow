# The chat helper (Claude or ChatGPT)

Back to [[HOME]] · Related: [[notes/shell]] · [[notes/finance-day]] · [[notes/weekly-plans]] · [[notes/money-flow-goals]] · [[notes/health]] · [[notes/navigation-settings]] · Code: [[notes/code-map#Claude helper]]

A small chat at the bottom right (2 January 2027). Rassam's words: "Quickly add a Claude connection to the app. I can just type or like speech to the text. It's like a chatbot on the bottom right, and it's small … I don't have to do those things manually myself. The AI would do that for me." Out in 1.3.3 with an API key; on his own Claude and ChatGPT plans since later that day (see "The connection"). To go back to the key: "load before_ask_logins" and take `electron/ask.cjs`, `main.cjs`, `preload.cjs`, `tools/ask/test.mjs` and `tools/perf` from commit 833f143. To take the whole chat out: "load before_ask_claude" and take the `tools/ask/test.mjs` line out of `tools/check.sh`; leave `electron/ask.cjs`, which `main.cjs` loads and which does nothing by itself.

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
- `electron/ask.cjs` decides everything Flow hands over: his messages in this chat, the answers to them, today's date, IDR or MYR, and fixed instructions. **Nothing saved goes along**: no entries, no names of goals or projects, no account name. A project is matched by name in the page (`askPutHealth`); when it isn't found, he is shown his projects and the other side only hears that there was no match (`say` / `tell`).
- **What the programs add by themselves**: Claude Code puts his Claude account's email, the folder it runs in (an empty one, `flow-ask-…`), the macOS version and the date with each message, to Anthropic only (seen 2 January 2027 by asking it). Codex was not asked; expect the same kind of thing, to OpenAI.
- Sending anything more (names of existing goals, for example) needs his yes first, told exactly what would go.
- The chat is kept in memory only: gone when the app is closed or the account changed. At most the last 16 turns are sent. Switching between Claude and ChatGPT in the middle of a chat hands the other one the chat so far.

## The connection
- His words (2 January 2027): "I want you to not API key, but it detects your Claude login. So I don't have an API key for Claude, but I have a subscription for Claude and ChatGPT. So I want you to also link ChatGPT with the app."
- **Flow starts the companies' own programs**, which he installed and signed in to: Claude Code (`claude -p`) and Codex, which comes inside the ChatGPT app (`codex exec`). It never opens, copies or asks for a login. Never read `~/.codex/auth.json` or Claude's Keychain item, and never call either company's servers with what is in them.
- **Why this is allowed and a login of our own is not** (code.claude.com "Legal and compliance", read 2 January 2027): other apps may not offer a claude.ai login or send requests with people's plan credentials for them, but that does not stop somebody "signing in to the unmodified Claude Code binary" with their own plan. `claude -p` counts towards the plan's limits. OpenAI's pages say `codex exec` uses the saved ChatGPT login, and recommend API keys for automation; they don't mention a case like this one.
- **No money beyond the plan**: every `ANTHROPIC_*`, `OPENAI_*`, `CLAUDE*` and `CODEX_*` setting is taken out of the surroundings (`askEnv`), since a key there would be charged instead; a program signed in with an API key counts as signed out.
- **Who is signed in** (`askReady`) is looked at when the chat or Settings opens and each time he comes back to the window: about half a second. Both in: a switch at the top of the chat (kept under `flow-ask-who`, the computer's, not an account's). One in: that one. None: the chat says so, and Settings › Chat says what to do for each. Friends use their own plans the same way.
- Where the programs are looked for: `~/.local/bin`, `/opt/homebrew/bin`, `/usr/local/bin`, `PATH`; for Codex first inside `ChatGPT.app`.
- Claude runs as `opus` (the newest Opus) at low effort; Codex as the plan's default model at low effort. Both without tools, without his own settings, CLAUDE.md or plugins, in an empty folder removed afterwards, and without a saved session.
- **Codex stops at a switch it doesn't know** (`Unknown feature flag`), so `GPT_OFF` is held against its own `features list` first. Offline it waits for ever: it is stopped at "waiting for network" and the chat says there is no connection.
- The answer comes back as JSON held to `SCHEMA` by both, and the page checks it again (`askRead`). One request per message, 60 seconds at most.

## Speaking
- The microphone button starts the Mac's own Dictation in the box (`Menu.sendActionToFirstResponder("startDictation:")`, the Edit menu's Start Dictation). The system listens and types, so Flow needs no microphone permission. Dictation has to be on in System Settings › Keyboard (it was on his Mac). Windows has no such button; Win+H does the same there.

## In the code
- Shell: `ask.cjs` (both programs: finding, looking, sending, reading the answer), two handlers and `askDictate` in `main.cjs`, `window.flowAsk` (`ready`, `send`, `dictate`) in `preload.cjs`.
- Page: `askRead`, `askPutFin` / `askTakeFin`, `askPutHealth` / `askTakeHealth` (plain functions, tested), `askFile` / `askTake`, `AskClaude` (button and chat), `useAskLogins` and `AskLogins` (Settings).
- Health's entries belong to `HealthApp` while it is on screen, so it hands its way in to `askHub.health`; otherwise `askHealth` reads and writes the store. Writing the store while Health is open would be lost at its next save.
- The button has the calculator's look and stands above what is in the corner already (`on-year`, `on-trade`, `body.ask-up`).

## Checked
- `node tools/ask/test.mjs` (part of `npm run check`): hand-written answers through the app's own functions, Undo back to the exact start, what can't be used, what is sent. No request.
- `tools/perf` journeys `ask` (finance) and `asksides` (Health, crypto), with `--ask`: a stand-in for Claude; stills in both looks.
- **Real answers from both** (2 January 2027, made-up messages): three chats each through `ask.cjs` in the bare surroundings of an app opened from the Dock (dictated with a change of mind; a project with its goal, a daily to-do and a dinner; an answer to a question). Every entry right from both. Claude 3 to 4 seconds, ChatGPT 4.5 to 7. Also through the real preload and handlers in a hidden Electron; offline (Claude 3 seconds, ChatGPT 13 to say so) and signed out.
- **Not checked**:
  - The installed app itself with a real message (the pieces were, one by one).
  - What a reached plan limit looks like: the words looked for (`askWhy`) are from memory. An unknown refusal shows as "The answer couldn't be used".
  - The microphone button: that the Mac has the command was checked, not that words arrive in the box.
  - Windows: `claude.exe` in `~/.local/bin` should be found; a `codex` put there by npm is a `.cmd` and is not.
  - Lag when the chat opens or closes (stills only, no timing).
- **Known limit**: a plan ticked as done becomes an expense of its own, so Undo in the chat no longer takes that expense away, though it says "Taken back".
