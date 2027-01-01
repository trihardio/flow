/* The Claude helper's request (2 January 2027, asked for by Rassam: "quickly add a Claude connection to the app"). Used by
   main.cjs; no Electron in here, so tools/ask/test.mjs can read it.
   What leaves the Mac is decided in this file and nowhere else: what he typed in this chat, Claude's own answers to it,
   today's date, his currency, and the instructions below. None of his saved entries, no names of goals or projects, no
   account name. A project he names is looked up by the page, on the Mac. */
const ASK_URL = "https://api.anthropic.com/v1/messages";
const ASK_MODEL = "claude-opus-5-6";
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
const askBody = (list, today, cur) => {
  const messages = turns(list);
  if (!messages || !/^\d{4}-\d{2}-\d{2}$/.test(today)) return null;
  return { model: ASK_MODEL, max_tokens: 8000, system: system(today, cur === "MYR" ? "MYR" : "IDR"), messages,
           output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } } };
};
// Claude's answer: { text } (the JSON, for the page to check), or { error: one of key, credit, busy, again }
const askAnswer = (status, j) => {
  const said = (j && j.error && j.error.message) || "";
  if (status === 401 || status === 403) return { error: "key" };
  if (status === 402 || /credit balance/i.test(said)) return { error: "credit" };
  if (status === 429 || status >= 500) return { error: "busy" };
  if (status !== 200 || !j || j.stop_reason !== "end_turn") return { error: "again" };
  const b = (Array.isArray(j.content) ? j.content : []).filter((x) => x.type === "text").pop();
  return b ? { text: b.text } : { error: "again" };
};
const askKeyOk = (k) => typeof k === "string" && /^sk-ant-(?!admin)[\w-]{20,300}$/.test(k.trim());

module.exports = { ASK_URL, ASK_MS, SCHEMA, askBody, askAnswer, askKeyOk };
