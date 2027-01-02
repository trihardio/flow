// The Claude helper, tested without Claude: answers written by hand go through the app's own functions (taken out of
// App.jsx as they stand), and what would be sent is looked at. No request is made. Part of `npm run check`.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { pick } from "../ocr/pick.mjs";

const { askPrompt, askEnv, claudeAnswer, gptAnswer } = createRequire(import.meta.url)("../../electron/ask.cjs");
const { askRead, askPutFin, askTakeFin, askPutHealth, askTakeHealth, askTurns, cleanHealth } = await pick(["askRead", "askPutFin", "askTakeFin", "askPutHealth", "askTakeHealth", "askTurns", "cleanHealth"]);

const today = "2027-01-02", sunday = "2027-01-03";
const read = (entries, reply = "") => askRead(JSON.stringify({ reply, entries }), today);
const ids = (add) => new Set(add.map((e) => e.id));
const fin = () => ({ spending: { [today]: [{ id: "a", amount: 1000, desc: "tea" }], "2027-01-01": [{ id: "z", amount: 0, zero: true }] }, incomes: {}, plans: [], goals: [] });
const health = () => cleanHealth({ projects: [{ id: "k", name: "Kimchi", goals: [] }, { id: "l", name: "Lean body", goals: [] }] });

// the weekend: a plan with its cost, and the thing to do
{
  const { add, bad } = read([{ kind: "plan", name: "Go-kart", date: sunday, amount: 200000, currency: "IDR" }, { kind: "todo", name: "Go-kart", date: sunday, repeat: "once" }]);
  assert.equal(bad.length, 0);
  const d = fin(), h = health();
  const p = askPutFin(d, add.slice(0, 1)), q = askPutHealth(h, add.slice(1), today);
  assert.deepEqual(p, { plans: [{ id: add[0].id, amount: 200000, desc: "Go-kart", date: sunday }] });
  assert.equal(q.h.todos[0].from, sunday);
  assert.deepEqual(cleanHealth(q.h), q.h);                                   // kept whole by the app's own reading
  assert.deepEqual(askTakeFin({ ...d, ...p }, ids(add)), d);                 // Undo: as it was
  assert.deepEqual(askTakeHealth(q.h, ids(add)), h);
}
// money: ringgit, an expense of a day to come is a plan, a no-spend mark goes, income lands in its month
{
  const { add } = read([{ kind: "expense", name: "Lunch", date: "2027-01-01", amount: 11.5, currency: "MYR" }, { kind: "expense", name: "Haircut", date: sunday, amount: 50000, currency: "IDR" },
    { kind: "income", name: "Salary", date: today, amount: 5e6, currency: "IDR" }, { kind: "savings_goal", name: "Japan", amount: 2e7, currency: "IDR" }]);
  assert.deepEqual(add.map((e) => e.kind), ["expense", "plan", "income", "savings_goal"]);
  const d = fin(), p = askPutFin(d, add);
  assert.deepEqual(p.spending["2027-01-01"].map((x) => x.amount), [50600]);
  assert.equal(p.incomes["2027-01"][0].day, 2);
  assert.equal(p.goals[0].target, 2e7);
  p.goals[0].deposits = [{ id: "d", amount: 1, date: today }];               // used since: Undo leaves it
  const back = askTakeFin({ ...d, ...p }, ids(add));
  assert.equal(back.goals.length, 1);
  assert.deepEqual([back.plans, back.incomes, back.spending[today]], [[], {}, d.spending[today]]);
}
// Health: a quote, an event, a new project with its goal, a goal under one that exists, one that is not there
{
  const { add } = read([{ kind: "project_goal", name: "Run", project: "Marathon", count: 50 }, { kind: "project", name: "Marathon", by: "" }, { kind: "quote", name: "Hunger is hard", by: "Ronaldo" },
    { kind: "event", name: "Dinner", date: sunday, from: "19:00", to: "21:00", place: "" }, { kind: "project_goal", name: "No sugar", project: "lean", count: 1 }, { kind: "project_goal", name: "X", project: "Secret", count: 1 }]);
  const h = health(), q = askPutHealth(h, add, today);
  assert.equal(q.done.length, 5);
  assert.deepEqual(q.h.quotes.map((x) => [x.t, x.by]), [["Hunger is hard", "Ronaldo"]]);
  assert.equal(q.h.classes[0].once, sunday);
  assert.deepEqual(q.h.projects.map((p) => p.goals.length), [0, 1, 1]);
  assert.deepEqual(cleanHealth(q.h), q.h);
  assert.match(q.bad[0].say, /Kimchi/);                                      // he is shown his projects
  assert.doesNotMatch(q.bad[0].tell, /Kimchi/);                              // Claude is not
  assert.deepEqual(askTakeHealth(q.h, ids(add)).projects, h.projects);
}
// what can't be used is said, never guessed
{
  const { add, bad } = read([{ kind: "plan", name: "A", date: sunday, amount: 0, currency: "IDR" }, { kind: "plan", name: "B", date: "2027-02-31", amount: 1, currency: "IDR" }, { kind: "plan", name: "C", date: "2026-12-31", amount: 1, currency: "IDR" },
    { kind: "todo", name: "", date: today }, { kind: "event", name: "E", date: today, from: "9", to: "10:00" }, { kind: "expense", name: "F", amount: 5, currency: "IDR" }, { kind: "quote", name: "q".repeat(241), by: "" }, { kind: "delete", name: "everything" }]);
  assert.equal(add.length, 0);
  assert.equal(bad.length, 7);
  assert.equal(askRead("not json", today), null);
}
// what is sent: his words, the date, the currency; never what stood in the way on his side
{
  const list = askTurns([{ me: "one" }, { raw: "{}", bad: [{ say: "You have Kimchi", tell: "X: could not be added" }], gone: true }, { me: "two" }]);
  const sent = JSON.stringify(askPrompt(list, today, "MYR"));
  assert.match(sent, /Saturday 2027-01-02/); assert.match(sent, /currency is MYR/); assert.match(sent, /took those entries back/);
  assert.doesNotMatch(sent, /You have Kimchi/);
  assert.equal(askPrompt([{ role: "assistant", text: "x" }], today, "IDR"), null);
}
// one message goes as it is; a longer chat as one text, the new message last
assert.equal(askPrompt([{ role: "user", text: "tea 5k" }], today, "IDR").text, "tea 5k");
assert.match(askPrompt([{ role: "user", text: "a" }, { role: "assistant", text: "b" }, { role: "user", text: "c" }], today, "IDR").text, /User: a\n\nYou: b\n\nThe user's new message:\n\nc$/);
// a key lying about is never used in place of the plan
{
  const env = askEnv({ HOME: "/h", Path: "x", ANTHROPIC_API_KEY: "k", OPENAI_API_KEY: "k", CODEX_API_KEY: "k", CLAUDE_CODE_USE_BEDROCK: "1", CODEX_HOME: "/c" });
  assert.equal(env.HOME, "/h"); assert.equal(env.CODEX_HOME, "/c");
  assert.deepEqual(Object.keys(env).filter((k) => /KEY|BEDROCK|^Path$/.test(k)), []);
}
// what the two programs print (their own words, 2 January 2027), answers and not
{
  const cl = (o) => claudeAnswer(JSON.stringify({ is_error: false, api_error_status: null, ...o }));
  assert.deepEqual(cl({ structured_output: { reply: "", entries: [] } }), { text: '{"reply":"","entries":[]}' });
  assert.deepEqual([cl({ is_error: true, result: "Not logged in · Please run /login" }), cl({ is_error: true, result: "You've hit your session limit" }), cl({ is_error: true, api_error_status: 529, result: "" }),
    cl({ is_error: true, result: "API Error: Connection refused — a firewall or proxy may be blocking it (ECONNREFUSED)" }), cl({ result: "no shape" }), claudeAnswer("")].map((r) => r.error), ["out", "limit", "busy", "offline", "again", "again"]);
  const gp = (...ev) => gptAnswer(ev.map((e) => JSON.stringify(e)).join("\n") + "\n"), item = { type: "item.completed", item: { type: "agent_message", text: "{}" } };
  assert.deepEqual(gp({ type: "turn.started" }, item, { type: "turn.completed" }), { text: "{}" });
  assert.deepEqual([gp(item), gp({ type: "error", message: "Reconnecting... waiting for network (Connection failed: error sending request)" }), gp({ type: "turn.failed", error: { message: "You've hit your usage limit." } }), gptAnswer("")].map((r) => r.error), ["again", "offline", "limit", "again"]);
}
console.log("ok: the Claude helper");
