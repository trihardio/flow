/* The chat helper's two connections (2 January 2027; on his own plans since the same day: "I want you to not API key, but
   it detects your Claude login … also link ChatGPT"). Used by main.cjs; no Electron in here, so tools/ask/test.mjs can read it.
   A message goes through the company's own program, installed and signed in by him: Claude Code (`claude -p`) or Codex, which
   comes inside the ChatGPT app (`codex exec`). Flow never opens, copies or asks for a login, and keeps no key.
   What Flow hands over is decided in this file and nowhere else: what he typed in this chat, the answers to it, today's date,
   his currency, and the instructions below. None of his saved entries, no names of goals or projects, no account name. A
   project he names is looked up by the page, on the Mac. The programs run in an empty folder, with their tools, his own
   settings and his projects left out. */
const { execFile } = require("node:child_process");
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const ASK_MS = 60000;
const ASK_TURNS = 16, ASK_LONG = 6000;      // how much of the chat goes along, and the longest one message may be

const obj = (props) => ({ type: "object", additionalProperties: false, required: Object.keys(props), properties: props });
const DAY = { type: "string", description: "YYYY-MM-DD" }, TIME = { type: "string", description: "HH:MM, 24-hour" };
const CUR = { type: "string", enum: ["IDR", "MYR"] };
const SCHEMA = obj({
  reply: { type: "string", description: "A question, or what could not be added and why. Empty when everything was clear." },
  entries: { type: "array", items: { anyOf: [
    obj({ kind: { type: "string", enum: ["expense", "income", "plan"] }, name: { type: "string" }, date: DAY, amount: { type: "number" }, currency: CUR }),
    obj({ kind: { type: "string", enum: ["savings_goal"] }, name: { type: "string" }, amount: { type: "number" }, currency: CUR }),
    obj({ kind: { type: "string", enum: ["todo"] }, name: { type: "string" }, date: DAY, repeat: { type: "string", enum: ["once", "daily", "weekdays", "weekly"] } }),
    obj({ kind: { type: "string", enum: ["event"] }, name: { type: "string" }, date: DAY, from: TIME, to: TIME, place: { type: "string", description: "Empty when not said" } }),
    obj({ kind: { type: "string", enum: ["project"] }, name: { type: "string" }, by: { type: "string", description: "Last day, YYYY-MM-DD. Empty when not said" } }),
    obj({ kind: { type: "string", enum: ["project_goal"] }, name: { type: "string" }, project: { type: "string", description: "The project's name as the user said it" }, count: { type: "integer", description: "How many times; 1 for a goal ticked once" } }),
    obj({ kind: { type: "string", enum: ["quote"] }, name: { type: "string", description: "The quote itself, without quotation marks" }, by: { type: "string", description: "Who said it. Empty when not said" } }),
  ] } },
});

const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const system = (today, cur) => `You log things for the user of Flow, a private app for money, to-dos and goals. Turn what they say into entries. They often dictate, so read odd words by sense.

Today is ${WEEK[new Date(`${today}T12:00:00`).getDay()]} ${today}. Their currency is ${cur}.

Kinds of entry:
- expense: money already spent, today or earlier. income: money that came in.
- plan: a cost still to come, today or later.
- todo: something to do on a day. "weekly" repeats on that date's weekday; for two weekdays make two to-dos.
- event: something with both a start and an end time. With only a start time, make a to-do and put the time in its name.
- savings_goal: an amount to save up for something.
- project: a big aim with goals under it. project_goal: one goal under a project the user names.
- quote: a line to keep.

Something they want to do that also costs money is two entries: a plan for the cost, and a todo (or event) for doing it.

Amounts are full numbers: 50k, 50rb and 50 thousand are 50000; 1.5jt and 1.5 million are 1500000. Use ${cur} unless they name the other one. For any currency other than IDR or MYR, ask for the amount in one of those.
A weekday means the next one, today included; for something that already happened, the last one. An expense or income with no day is today.

Never guess an amount, a day or a project that is missing or could mean two things ("this weekend" is two days). Add the entries that are clear and ask about the rest in reply, in one short question. Entries from your earlier answers are already saved: after an answer to your question, give only what is new.

You can only add. You cannot see, change or delete what is saved; if asked to, say so. Flow's Awards are earned automatically from what is logged and cannot be added: for an achievement to work towards, offer a project goal.
Lines in [brackets] come from Flow, not from the user.

reply is plain text in the user's language, one or two short sentences. Flow lists what was added by itself, so never say it in reply.`;

// the chat as the page hands it over, checked: whole turns only, the first one the user's
const turns = (list) => {
  const t = (Array.isArray(list) ? list : []).filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string" && m.text.trim())
    .slice(-ASK_TURNS).map((m) => ({ role: m.role, content: m.text.slice(0, ASK_LONG) }));
  while (t.length && t[0].role !== "user") t.shift();
  return t.length && t[t.length - 1].role === "user" ? t : null;
};
// { system, text }: the instructions, and the chat as one text (neither program takes earlier answers any other way)
const askPrompt = (list, today, cur) => {
  const t = turns(list);
  if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(today)) return null;
  const last = t.pop().content;
  return { system: system(today, cur === "MYR" ? "MYR" : "IDR"),
           text: t.length ? `The chat so far:\n\n${t.map((m) => `${m.role === "user" ? "User" : "You"}: ${m.content}`).join("\n\n")}\n\nThe user's new message:\n\n${last}` : last };
};

// why there is no answer: out (signed out), limit (the plan's), offline, busy or again
const askWhy = (status, said) => {
  if (status === 401 || status === 403 || /not logged in|\/login|log ?in again|unauthori[sz]ed|authenticat|token.{0,40}(expired|revoked)/i.test(said)) return "out";
  if (status === 429 || /usage limit|rate.?limit|hit your .{0,20}limit|limit reached/i.test(said)) return "limit";
  if (/connection (failed|refused|error)|unable to connect|waiting for network|ENOTFOUND|ECONN|EAI_AGAIN|stream disconnected/i.test(said)) return "offline";
  return status >= 500 || /overloaded|at capacity|high demand/i.test(said) ? "busy" : "again";
};
const json = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
// what each program printed, as { text } (the JSON, for the page to check) or { error }
const claudeAnswer = (out) => {
  const j = json(out) || {};
  return !j.is_error && j.structured_output ? { text: JSON.stringify(j.structured_output) } : { error: askWhy(j.api_error_status, String(j.result || "")) };
};
const gptAnswer = (out) => {
  const ev = out.split("\n").map(json).filter(Boolean);
  const said = ev.filter((e) => e.type === "item.completed" && e.item && e.item.type === "agent_message").pop();
  if (said && ev.some((e) => e.type === "turn.completed")) return { text: said.item.text };
  return { error: askWhy(0, ev.map((e) => (e.type === "turn.failed" ? e.error && e.error.message : e.type === "error" ? e.message : "") || "").join("\n")) };
};

/* ---- the programs ---- */
const exe = process.platform === "win32" ? ".exe" : "";
const GPT_IN = "ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex";
// an app opened from the Dock is not told where a terminal looks, so the usual places are looked in first
const DIRS = [path.join(os.homedir(), ".local", "bin"), "/opt/homebrew/bin", "/usr/local/bin", ...(process.env.PATH || "").split(path.delimiter)].filter((d) => path.isAbsolute(d));
const askBin = (who) => [
  ...(who === "chatgpt" ? [path.join("/Applications", GPT_IN), path.join(os.homedir(), "Applications", GPT_IN)] : []),
  ...DIRS.map((d) => path.join(d, (who === "claude" ? "claude" : "codex") + exe)),
].find((f) => fs.existsSync(f)) || null;
// without any key or switch of theirs in the surroundings: a key there would be charged instead of the plan
const askEnv = (env) => ({ ...Object.fromEntries(Object.entries(env).filter(([k]) => k === "CODEX_HOME" || k === "CLAUDE_CONFIG_DIR" || !/^(path$|ANTHROPIC_|OPENAI_|CLAUDE|CODEX_)/i.test(k))),
  PATH: DIRS.join(path.delimiter), CLAUDE_CODE_MAX_RETRIES: "2" });
// stop: what it prints when it would go on waiting for ever
const run = (bin, args, { input = "", cwd = os.tmpdir(), ms = 15000, stop } = {}) => new Promise((res) => {
  let hit = false;
  const p = execFile(bin, args, { cwd, env: askEnv(process.env), timeout: ms, maxBuffer: 8 * 1024 * 1024, windowsHide: true },
    (err, out, say) => res({ ok: !err, late: !!(err && err.killed) && !hit, out: String(out || ""), say: String(say || "") }));
  p.stdin.on("error", () => { /* it ended before reading: its answer says why */ });
  p.stdin.end(input);
  if (stop) p.stdout.on("data", (d) => { if (!hit && stop.test(d)) { hit = true; p.kill(); } });
});

// is he signed in with a plan: { state: "in" | "out" | "none" (no such program), plan? }. A sign-in by API key counts as out
const LOOK = {
  claude: async (bin) => { const j = json((await run(bin, ["auth", "status"])).out); return j && j.loggedIn && j.authMethod === "claude.ai" ? { state: "in", plan: j.subscriptionType || "" } : { state: "out" }; },
  chatgpt: async (bin) => { const r = await run(bin, ["login", "status"]); return { state: r.ok && /using ChatGPT/i.test(r.out + r.say) ? "in" : "out" }; },
};
const known = {};
const askLook = async (who) => { const bin = askBin(who); return (known[who] = bin ? await LOOK[who](bin) : { state: "none" }); };
const askReady = async () => { const [claude, chatgpt] = await Promise.all([askLook("claude"), askLook("chatgpt")]); return { claude, chatgpt }; };

// Codex's own abilities, none of them wanted here. Naming one it doesn't know stops it, so it is asked which it has
const GPT_OFF = ["shell_tool", "unified_exec", "apps", "plugins", "hooks", "browser_use", "computer_use", "image_generation", "in_app_browser", "multi_agent", "view_image", "goals"];
const SEND = {
  claude: async (bin, say, cwd) => {
    const r = await run(bin, ["-p", "--model", "opus", "--effort", "low", "--tools", "", "--strict-mcp-config", "--setting-sources", "", "--disable-slash-commands", "--no-session-persistence",
      "--system-prompt", say.system, "--json-schema", JSON.stringify(SCHEMA), "--output-format", "json"], { input: say.text, cwd, ms: ASK_MS });
    return r.late ? { error: "busy" } : claudeAnswer(r.out);
  },
  chatgpt: async (bin, say, cwd) => {
    const how = path.join(cwd, "how.txt"), shape = path.join(cwd, "shape.json");
    fs.writeFileSync(how, say.system); fs.writeFileSync(shape, JSON.stringify(SCHEMA));
    const has = new Set((await run(bin, ["features", "list"])).out.split("\n").map((l) => l.split(/\s/)[0]));
    const set = [`model_instructions_file=${JSON.stringify(how)}`, 'approval_policy="never"', 'web_search="disabled"', 'model_reasoning_effort="low"', "project_doc_max_bytes=0"];
    const r = await run(bin, ["exec", "--ephemeral", "--ignore-user-config", "--ignore-rules", "--skip-git-repo-check", "--sandbox", "read-only", ...set.flatMap((c) => ["-c", c]),
      ...GPT_OFF.filter((f) => has.has(f)).flatMap((f) => ["--disable", f]), "--output-schema", shape, "--json", "-"], { input: say.text, cwd, ms: ASK_MS, stop: /waiting for network/ });
    return r.late ? { error: "busy" } : gptAnswer(r.out);
  },
};
const askSend = async (who, list, today, cur) => {
  const say = askPrompt(list, today, cur);
  if (!say || !Object.hasOwn(SEND, who)) return { error: "again" };
  if (!known[who] || known[who].state !== "in") await askLook(who);
  if (known[who].state !== "in") return { error: "out" };
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "flow-ask-"));
  try { return await SEND[who](askBin(who), say, cwd); }
  catch (e) { return { error: "again" }; }
  finally { fs.rmSync(cwd, { recursive: true, force: true }); }
};

module.exports = { askPrompt, askEnv, claudeAnswer, gptAnswer, askReady, askSend };
