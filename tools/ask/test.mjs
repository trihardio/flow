// The Claude helper, tested without Claude: answers written by hand go through the app's own functions (taken out of
// App.jsx as they stand), and what would be sent is looked at. No request is made. Part of `npm run check`.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { pick } from "../ocr/pick.mjs";

const { askBody, askAnswer, askKeyOk } = createRequire(import.meta.url)("../../electron/ask.cjs");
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
  const sent = JSON.stringify(askBody(list, today, "MYR"));
  assert.match(sent, /Saturday 2027-01-02/); assert.match(sent, /currency is MYR/); assert.match(sent, /took those entries back/);
  assert.doesNotMatch(sent, /You have Kimchi/);
  assert.equal(askBody([{ role: "assistant", text: "x" }], today, "IDR"), null);
}
// the answers that are not an answer
{
  const ok = { stop_reason: "end_turn", content: [{ type: "thinking", thinking: "" }, { type: "text", text: "{}" }] };
  assert.deepEqual(askAnswer(200, ok), { text: "{}" });
  assert.deepEqual([askAnswer(401, {}), askAnswer(400, { error: { message: "Your credit balance is too low" } }), askAnswer(529, null), askAnswer(200, { ...ok, stop_reason: "max_tokens" })].map((r) => r.error), ["key", "credit", "busy", "again"]);
  assert.ok(askKeyOk(" sk-ant-api03-" + "a".repeat(40)) && !askKeyOk("sk-ant-admin01-" + "a".repeat(40)) && !askKeyOk("hello"));
}
console.log("ok: the Claude helper");
