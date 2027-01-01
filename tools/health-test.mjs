// Tests Health's maths and its Apple Health reader exactly as they stand in src/App.jsx (the blocks are read out of the
// file, not copied).   node tools/health-test.mjs [--quiet]
// 1 BMI, the Asian bands, the healthy weights, the burn at rest · 2 the diet plan worked out by hand (90 kg → 75 kg in
// 3 months, the three ways), what each day comes short always adding up, a gain, 2,000 random goals · 3 dates
// 4 to-dos: which days they are on, which time of their run, the streak · 5 what is read back is made safe · 6 an
// Apple Health export: steps of two sources on one day, pounds, records cut across the pieces it is read in, a zip
import fs from "node:fs";
import zlib from "node:zlib";
const src = fs.readFileSync(process.argv.slice(2).find((x) => !x.startsWith("--")) || new URL("../src/App.jsx", import.meta.url), "utf8");
const block = (from, to) => {
  const a = src.indexOf(from), b = src.indexOf(to, a + 1);
  if (a < 0 || b < a) throw new Error(`block not found: ${from}`);
  return src.slice(a, b);
};
const maths = block("/* ---------- health: the maths", "/* ---------- health: the maths end");
const rest = block("const HL_KEY = ", "/* ---------- Apple Health:");
const apple = block("/* ---------- Apple Health:", "/* ---------- health: what the page shows");
const shotIdOk = (id) => typeof id === "string" && /^(hl-|ph:)[\w-]{1,60}$/.test(id);
const H = new Function("shotIdOk", "rtClean", `${maths}\n${rest}\n${apple}\nreturn { hlBmi, hlBand, hlHealthy, hlBmr, hlStepKcal, hlStepKm, hlPlan, hlPlanAt, hlAddMonths, hlAddDays, hlDays, hlDow,
  hlOn, hlRun, hl1rm, hlVolume, cleanHealth, hlOwn, hlBlank, HL_EMPTY, hlAppleRead, HL_FLOOR, hlPhoneRead, hlNumText, hlPhoneDay, hlKey, hlGoalAt, hlProjectAt, hlQuoteLine, hlCleanScene, hlTradeSums, cleanProjects: hlCleanProjects };`)(shotIdOk, (h) => (typeof h === "string" ? h : ""));   // (rtClean needs a page: here what is kept is passed through)

let fails = 0, checks = 0;
const quiet = process.argv.includes("--quiet");
const report = (ok, line) => { checks++; if (!ok) fails++; if (!ok || !quiet) console.log(`${ok ? "  ok " : "FAIL "} ${line}`); };
const near = (name, got, want, tol) => report(Math.abs(got - want) <= tol, `${name}: ${Math.round(got * 1000) / 1000} (want ${want} ± ${tol})`);
const is = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); report(ok, `${name}: ${JSON.stringify(got)}${ok ? "" : " (want " + JSON.stringify(want) + ")"}`); };

console.log("1. the body");
near("BMI of 90 kg at 168 cm", H.hlBmi(90, 168), 31.89, 0.01);
is("its band (Asian scale)", H.hlBand(H.hlBmi(90, 168))[1], "Obese II");
is("BMI 22.9 is healthy, 23 overweight", [H.hlBand(22.9)[1], H.hlBand(23)[1], H.hlBand(25)[1], H.hlBand(18.4)[1]], ["Healthy", "Overweight", "Obese I", "Underweight"]);
near("healthy from, at 168 cm", H.hlHealthy(168)[0], 52.21, 0.01);
near("healthy to, at 168 cm", H.hlHealthy(168)[1], 64.63, 0.01);
near("burn at rest, a man of 21, 90 kg, 168 cm (Mifflin)", H.hlBmr(90, 168, 21, "m"), 1850, 0.001);
near("the same as a woman", H.hlBmr(90, 168, 21, "f"), 1684, 0.001);
near("kcal a step at 90 kg", H.hlStepKcal(90), 0.05655, 0.0001);
near("km a step at 168 cm", H.hlStepKm(168) * 1000, 0.6972, 0.0001);
near("one-rep max of 80 kg × 5 (Epley)", H.hl1rm(80, 5), 93.33, 0.01);
is("a single is its own max", H.hl1rm(100, 1), 100);
is("volume of a session", H.hlVolume({ ex: [{ sets: [{ kg: 80, reps: 5 }, { kg: 80, reps: 5 }] }, { sets: [{ kg: 0, reps: 12 }] }] }), 800);

console.log("2. the diet plan: 90 kg → 75 kg in 3 months, from 23 October 2026");
const me = { kg: 90, cm: 168, age: 21, sex: "m", act: 1.375, steps: 8000 };
const by = H.hlAddMonths("2026-10-23", 3);
is("3 months on", by, "2027-01-23");
const g = { target: 75, by };
const eat = H.hlPlan(me, g, "2026-10-23", "eat");
is("days", eat.days, 92);
near("each day short, kcal", eat.daily, 1255.43, 0.01);
near("burned in a day (TDEE)", eat.tdee, 2543.75, 0.001);
near("eat less: eating stops at the floor", eat.eat, 1500, 0.001);
near("eat less: the rest walked, kcal", eat.extra, 211.68, 0.01);
is("eat less: steps to add (to the hundred, up)", eat.extraSteps, 3800);
is("eat less: steps a day", eat.steps, 11800);
near("a week, kg", eat.perWeek, 1.141, 0.001);
near("a week, % of him", eat.pct, 1.268, 0.001);
is("faster than 1% a week", eat.fast, true);
is("at 1% a week instead", eat.safeBy, "2027-02-27");
const both = H.hlPlan(me, g, "2026-10-23", "both"), move = H.hlPlan(me, g, "2026-10-23", "move");
near("both: eat", both.eat, 1916.04, 0.01);
is("both: steps to add", both.extraSteps, 11200);
near("move more: eat what he burns", move.eat, 2543.75, 0.001);
is("move more: steps to add", move.extraSteps, 22300);
for (const p of [eat, both, move]) near(`what is eaten and walked comes to the day's shortfall (${p === eat ? "eat" : p === both ? "both" : "move"})`, p.tdee + p.extra - p.eat, p.daily, 0.001);
const gain = H.hlPlan({ ...me, kg: 60 }, { target: 65, by: H.hlAddMonths("2026-10-23", 6) }, "2026-10-23", "both");
is("a gain: nothing walked", [gain.lose, gain.extraSteps], [false, 0]);
near("a gain: eat over what is burned", gain.eat - gain.tdee, gain.daily, 0.001);
is("a gain of 5 kg in 6 months is not too fast (0.5% a week)", gain.fast, false);
is("already there", H.hlPlan(me, { target: 90, by }, "2026-10-23").done, true);
near("the plan's line, half way", H.hlPlanAt({ start: 90, target: 75, from: "2026-10-23", by: "2027-01-23" }, H.hlAddDays("2026-10-23", 46)), 82.5, 0.001);
near("the plan's line, before it began", H.hlPlanAt({ start: 90, target: 75, from: "2026-10-23", by: "2027-01-23" }, "2026-10-01"), 90, 0.001);
{
  let s = 7, bad = 0;
  const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 2000; i++) {
    const p = { kg: 45 + rnd() * 120, cm: 145 + rnd() * 50, age: 15 + Math.floor(rnd() * 60), sex: rnd() < 0.5 ? "m" : "f", act: [1.2, 1.375, 1.55, 1.725, 1.9][Math.floor(rnd() * 5)], steps: 4000 + Math.floor(rnd() * 8) * 1000 };
    const goal = { target: Math.round(p.kg * (0.75 + rnd() * 0.35)), by: H.hlAddDays("2026-10-23", 7 + Math.floor(rnd() * 400)) };
    const plan = H.hlPlan(p, goal, "2026-10-23", ["eat", "both", "move"][i % 3]);
    const ok = Math.abs(plan.tdee + plan.extra - plan.eat - (plan.lose ? plan.daily : -plan.daily)) < 0.001 && (!plan.lose || plan.eat >= plan.floor - 1e-9)
      && plan.extraSteps >= 0 && plan.extraSteps % 100 === 0 && plan.extraSteps * H.hlStepKcal(p.kg) >= plan.extra - 1e-9 && Number.isFinite(plan.pct) && plan.safeBy >= "2026-10-23";
    if (!ok) bad++;
  }
  is("2,000 random goals: the sums hold, never under the floor, the steps cover the rest", bad, 0);
}

console.log("3. dates");
is("31 January + 1 month", H.hlAddMonths("2026-01-31", 1), "2026-02-28");
is("in a leap year", H.hlAddMonths("2028-01-31", 1), "2028-02-29");
is("across a year", H.hlAddMonths("2026-11-30", 3), "2027-02-28");
is("days between", H.hlDays("2026-10-23", "2027-01-23"), 92);
is("23 October 2026 is a Friday (Monday 0)", H.hlDow("2026-10-23"), 4);

console.log("4. to-dos");
const daily = { rep: "daily", from: "2026-10-17", len: 30, dows: [], done: {}, skip: {} };
is("every day for 30: on its first day, its 30th, not the 31st nor before it", ["2026-10-17", "2026-11-15", "2026-11-16", "2026-10-16"].map((k) => H.hlOn(daily, k)), [true, true, false, false]);
is("on 23 October it is day 7 of 30", (({ at, of }) => [at, of])(H.hlRun(daily, "2026-10-23")), [7, 30]);
const wk = { rep: "weekdays", from: "2026-10-19", len: 0, dows: [], done: {}, skip: {} };
is("weekdays: Friday yes, Saturday no, Monday yes", ["2026-10-23", "2026-10-24", "2026-10-26"].map((k) => H.hlOn(wk, k)), [true, false, true]);
const mwf = { rep: "days", from: "2026-10-01", len: 0, dows: [0, 2, 4], done: {}, skip: {} };
is("Mon · Wed · Fri", ["2026-10-19", "2026-10-20", "2026-10-21", "2026-10-23", "2026-10-25"].map((k) => H.hlOn(mwf, k)), [true, false, true, true, false]);
is("once: only its day", [H.hlOn({ rep: "once", from: "2026-10-23", done: {}, skip: {} }, "2026-10-23"), H.hlOn({ rep: "once", from: "2026-10-23", done: {}, skip: {} }, "2026-10-24")], [true, false]);
is("taken off one day only", ["2026-10-22", "2026-10-23"].map((k) => H.hlOn({ ...daily, skip: { "2026-10-22": 1 } }, k)), [false, true]);
const run = (done, k = "2026-10-23") => H.hlRun({ ...daily, done: Object.fromEntries(done.map((d) => [d, 1])) }, k).streak;
is("streak: three days before today, today not done yet", run(["2026-10-20", "2026-10-21", "2026-10-22"]), 3);
is("streak: and today done", run(["2026-10-20", "2026-10-21", "2026-10-22", "2026-10-23"]), 4);
is("streak: a day missed", run(["2026-10-20", "2026-10-22"]), 1);
is("streak: Mon · Wed · Fri skips the days between", H.hlRun({ ...mwf, done: { "2026-10-19": 1, "2026-10-21": 1, "2026-10-23": 1 } }, "2026-10-23").streak, 3);

console.log("5. what is read back");
is("nothing, or rubbish: a blank start", [H.HL_EMPTY(H.cleanHealth(null)), H.HL_EMPTY(H.cleanHealth("x")), H.HL_EMPTY(H.cleanHealth({ steps: [1, 2] }))], [true, true, true]);
const read = H.cleanHealth({
  profile: { cm: 168, kg: 90, age: 999, sex: "x", act: 3, steps: 9000 },
  steps: { "2026-10-23": 9500, "nope": 4, "2026-10-22": -5 }, weights: { "2026-10-23": 90.2, "2026-10-22": 9000 },
  todos: [{ id: "a", text: "Stretch", from: "2026-10-01", rep: "weird", len: -3, done: { "2026-10-02": 1, bad: 1 } }, { id: "b", text: "  ", from: "2026-10-01" }],
  classes: [{ id: "c", name: "Calculus", dow: 0, from: "08:00", to: "09:40" }, { id: "d", name: "Backwards", dow: 1, from: "10:00", to: "09:00" }, { id: "e", name: "Sunday+", dow: 7, from: "08:00", to: "09:00" }],
  board: [{ id: "n", kind: "note", text: "hi", x: -40 }, { id: "p", kind: "pic", img: "../../etc" }, { id: "q", kind: "pic", img: "hl-123-abc" }],
  goal: { target: 75, by: "2027-01-23", from: "2027-02-01", start: 90 },
});
is("profile: age and sex and activity put right, the rest kept", read.profile, { cm: 168, kg: 90, age: 21, sex: "m", act: 1.375, steps: 9000, move: 500 });
is("steps and weights out of range are dropped", [read.steps, read.weights], [{ "2026-10-23": 9500 }, { "2026-10-23": 90.2 }]);
is("an empty to-do is dropped, a strange repeat is once", read.todos.map((t) => [t.id, t.rep, t.len, Object.keys(t.done)]), [["a", "once", 0, ["2026-10-02"]]]);
// (since 28 October 2026 a class that ends before it starts runs overnight into the next day, at his request: "Backwards" is kept)
is("a class on no day is dropped; one that ends before it starts runs overnight and is kept", read.classes.map((c) => c.id), ["c", "d"]);
is("a picture that is not Health's is dropped", read.board.map((c) => c.id), ["n", "q"]);
is("a goal that ends before it began is dropped", read.goal, null);
const own = H.hlOwn({ ...H.hlBlank(), steps: { "2026-10-22": 100, "2026-10-23": 200 }, todos: [{ id: "x", test: true }, { id: "y" }], goal: { target: 75, test: true },
  tests: { steps: { "2026-10-22": 1 }, weights: {}, profile: 1 }, profile: { ...H.hlBlank().profile, kg: 90 } });
is("a backup leaves the test entries behind", [own.steps, own.todos.map((t) => t.id), own.goal, own.profile.kg, own.tests], [{ "2026-10-23": 200 }, ["y"], null, 0, undefined]);

console.log("6. an Apple Health export");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<HealthData locale="en_ID">\n` + [
  `<Record type="HKQuantityTypeIdentifierStepCount" sourceName="Rassam's iPhone" unit="count" startDate="2026-10-20 08:00:00 +0700" endDate="2026-10-20 08:10:00 +0700" value="1200"/>`,
  `<Record type="HKQuantityTypeIdentifierStepCount" sourceName="Rassam's iPhone" unit="count" startDate="2026-10-20 12:00:00 +0700" endDate="2026-10-20 12:10:00 +0700" value="3000"/>`,
  `<Record type="HKQuantityTypeIdentifierStepCount" sourceName="Rassam's Apple Watch" unit="count" startDate="2026-10-20 08:00:00 +0700" endDate="2026-10-20 08:10:00 +0700" value="4500"/>`,
  `<Record type="HKQuantityTypeIdentifierStepCount" sourceName="Rassam's iPhone" unit="count" startDate="2026-10-21 09:00:00 +0700" endDate="2026-10-21 09:30:00 +0700" value="6400"/>`,
  `<Record type="HKQuantityTypeIdentifierHeartRate" sourceName="Rassam's Apple Watch" unit="count/min" startDate="2026-10-21 09:00:00 +0700" endDate="2026-10-21 09:00:00 +0700" value="88"/>`,
  `<Record type="HKQuantityTypeIdentifierBodyMass" sourceName="Health" unit="kg" startDate="2026-10-20 07:00:00 +0700" endDate="2026-10-20 07:00:00 +0700" value="90.4"/>`,
  `<Record type="HKQuantityTypeIdentifierBodyMass" sourceName="Scale" unit="lb" startDate="2026-10-21 07:00:00 +0700" endDate="2026-10-21 07:00:00 +0700" value="198.4"/>`,
].join("\n") + `\n</HealthData>\n`;
const want = { steps: { "2026-10-20": 4500, "2026-10-21": 6400 }, weights: { "2026-10-20": 90.4, "2026-10-21": 90 }, days: 2, from: "2026-10-20", to: "2026-10-21" };
// a file read a few bytes at a time, so every record is cut somewhere
const pieces = (text, n) => {
  const bytes = new TextEncoder().encode(text);
  return { name: "export.xml", type: "text/xml", size: bytes.length,
           stream: () => new ReadableStream({ start(ctl) { for (let i = 0; i < bytes.length; i += n) ctl.enqueue(bytes.slice(i, i + n)); ctl.close(); } }) };
};
for (const n of [7, 37, 4096]) is(`export.xml in pieces of ${n} bytes`, await H.hlAppleRead(pieces(xml, n)), want);
is("a file that is no export", await H.hlAppleRead(pieces("<html><body>hello</body></html>", 64)), null);
// the zip the Health app makes: a folder with export.xml and another file before it
const zip = (files) => {
  const loc = [], cen = [];
  let off = 0;
  for (const [name, text, deflate] of files) {
    const raw = Buffer.from(text), data = deflate ? zlib.deflateRawSync(raw) : raw, nm = Buffer.from(name);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(deflate ? 8 : 0, 8);
    lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(raw.length, 22); lh.writeUInt16LE(nm.length, 26);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(deflate ? 8 : 0, 10);
    ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(raw.length, 24); ch.writeUInt16LE(nm.length, 28); ch.writeUInt32LE(off, 42);
    loc.push(lh, nm, data); cen.push(ch, nm);
    off += 30 + nm.length + data.length;
  }
  const cd = Buffer.concat(cen), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return new File([Buffer.concat([...loc, cd, end])], "export.zip", { type: "application/zip" });
};
is("export.zip, packed", await H.hlAppleRead(zip([["apple_health_export/export_cda.xml", "<ClinicalDocument/>", true], ["apple_health_export/export.xml", xml, true]])), want);
is("export.zip, stored", await H.hlAppleRead(zip([["apple_health_export/export.xml", xml, false]])), want);
is("a zip without export.xml", await H.hlAppleRead(zip([["notes.txt", "hello", true]])), null);

console.log("7. the file the iPhone's shortcut saves");
is("steps as a phone may write them", ["6240", "6.240", "6,240", "6 240", "6240.0", "6,240.5", "6.240,5", "12.345.678", "6240 steps"].map((x) => H.hlNumText(x, true)),
   [6240, 6240, 6240, 6240, 6240, 6240.5, 6240.5, 12345678, 6240]);
is("a weight as a phone may write it", ["90,2", "90.2", "90", "198.4", "1.234,5"].map((x) => H.hlNumText(x, false)), [90.2, 90.2, 90, 198.4, 1234.5]);
is("days: as written, or a moment with its zone on this Mac's calendar", ["2026-10-23", "  2026-10-23 ", "2026-02-30", "23/10/2026", "2026-10-22T23:30:00Z"].map(H.hlPhoneDay),
   ["2026-10-23", "2026-10-23", null, null, H.hlKey(new Date("2026-10-22T23:30:00Z"))]);
const file = ["flow-health", "2026-10-17;6240", "2026-10-18;9.120", "2026-10-19;11,034", "2026-10-20;0", "2026-10-21;7400", "2026-10-21;600", "rubbish", "2026-10-22;", "",
              "weight;2026-10-23;90,2;kg"].join("\n");
is("a week from the phone", H.hlPhoneRead(file),
   { steps: { "2026-10-17": 6240, "2026-10-18": 9120, "2026-10-19": 11034, "2026-10-20": 0, "2026-10-21": 8000 }, weights: { "2026-10-23": 90.2 }, sleep: {}, days: 5, nights: 0, from: "2026-10-17", to: "2026-10-21" });
// sleep (29 October 2026): a watch's night in stages across midnight, the awake pieces left out, a nap that is no night, a
// phone's In Bed with Asleep inside it, HealthKit's numbers, a moment with its zone
const watch = ["sleep;2026-10-27 23:20;2026-10-27 23:41;Awake", "sleep;2026-10-27 23:41;2026-10-28 01:10;Core", "sleep;2026-10-28 01:10;2026-10-28 02:00;Deep",
  "sleep;2026-10-28 02:00;2026-10-28 02:12;Awake", "sleep;2026-10-28 02:12;2026-10-28 06:58;REM", "sleep;2026-10-28 06:58;2026-10-28 07:30;Awake",
  "sleep;2026-10-28 14:00;2026-10-28 14:40;Core"].join("\n");
is("a watch's night: first piece asleep to last, the nap left out", H.hlPhoneRead(watch).sleep, { "2026-10-28": { bed: "23:41", wake: "06:58" } });
is("a phone alone: Asleep inside In Bed", H.hlPhoneRead("sleep;2026-10-26 22:50;2026-10-27 07:05;In Bed\nsleep;2026-10-26 23:15;2026-10-27 06:40;Asleep").sleep,
   { "2026-10-27": { bed: "23:15", wake: "06:40" } });
is("only In Bed: that is the night", H.hlPhoneRead("sleep;2026-10-26 22:50;2026-10-27 07:05;In Bed").sleep, { "2026-10-27": { bed: "22:50", wake: "07:05" } });
is("HealthKit's numbers (0 in bed, 2 awake) and pieces under 3 hours apart joined", H.hlPhoneRead("sleep;2026-10-26 22:50;2026-10-27 07:05;0\nsleep;2026-10-27 00:10;2026-10-27 03:00;3\nsleep;2026-10-27 03:00;2026-10-27 03:30;2\nsleep;2026-10-27 05:00;2026-10-27 06:30;4").sleep,
   { "2026-10-27": { bed: "00:10", wake: "06:30" } });
is("two nights, and a moment with its zone", Object.keys(H.hlPhoneRead("sleep;2026-10-25T15:00:00Z;2026-10-25T22:30:00Z;Core\nsleep;2026-10-26 23:00;2026-10-27 06:00;Core").sleep).length, 2);
is("sleep alone is enough to read", H.hlPhoneRead("flow-health\nsleep;2026-10-26 23:00;2026-10-27 06:00;Core").nights, 1);
is("a short sleep is no night", H.hlPhoneRead("sleep;2026-10-27 13:00;2026-10-27 14:20;Asleep"), null);
{
  const c = H.cleanHealth({ sleep: { "2026-10-27": { bed: "23:00", wake: "07:00", feel: 4, ph: 1 }, "2026-10-26": { feel: 9 }, "2026-10-25": { feel: 2 } },
    typedKg: { "2026-10-20": 1, bad: 1 }, clsNotes: { "BTW1042 Tutorial": { about: "Dr Lim", items: [{ id: "a", t: "Week 5 slides", url: "https://x.edu/w5.pptx", star: 1, k: "2026-10-27", at: 5 },
      { id: "b", t: "", url: "javascript:alert(1)" }, { id: "c", t: "Deck", file: "relative/path.pdf" }, { id: "d", t: "Read ch. 3" }] }, empty: { about: "", items: [] } } });
  is("sleep keeps his rating and the phone's mark; a bad rating alone is no night", c.sleep, { "2026-10-27": { bed: "23:00", wake: "07:00", feel: 4, ph: 1 }, "2026-10-25": { feel: 2 } });
  is("weights he typed", c.typedKg, { "2026-10-20": 1 });
  is("class notes: by name, only web links and whole paths", c.clsNotes, { "btw1042 tutorial": { about: "Dr Lim", items: [
    { id: "a", t: "Week 5 slides", url: "https://x.edu/w5.pptx", star: 1, k: "2026-10-27", at: 5 }, { id: "c", t: "Deck", at: 0 }, { id: "d", t: "Read ch. 3", at: 0 }] } });
}
is("the weight in pounds, and in stone", [H.hlPhoneRead("weight;2026-10-23;198.4;lb").weights, H.hlPhoneRead("weight;2026-10-23;14.2;st").weights],
   [{ "2026-10-23": 90 }, { "2026-10-23": 90.2 }]);
is("written with Windows line ends", H.hlPhoneRead("flow-health\r\n2026-10-23;5000\r\n").steps, { "2026-10-23": 5000 });
is("no weight found that day: the line is passed over", H.hlPhoneRead("flow-health\n2026-10-23;5000\nweight;;;").weights, {});
is("nothing readable", [H.hlPhoneRead("flow-health\nweight;;;"), H.hlPhoneRead(""), H.hlPhoneRead(null), H.hlPhoneRead("23/10/2026;5000")], [null, null, null, null]);
is("a step count out of range is passed over", H.hlPhoneRead("2026-10-23;-5\n2026-10-22;900000\n2026-10-21;12").steps, { "2026-10-21": 12 });

console.log("8. projects");
{
  const p = { id: "p", name: "2027", from: "2027-01-01", by: "2027-12-31", goals: [{ id: "a", text: "Tick", kind: "tick", done: "2027-01-02" }, { id: "b", text: "Books", kind: "count", of: 12, n: 3 },
    { id: "c", text: "Train", kind: "gym", of: 4 }, { id: "d", text: "Walk", kind: "steps", of: 2 }, { id: "e", text: " " }] };
  const h = H.cleanHealth({ projects: [p, { id: "x", name: " " }, { id: "y", name: "Odd", look: "nope", from: "soon", by: "2020-01-01", goals: "none" }], quotes: [{ id: "q", t: "Go", by: "Me" }, { id: "r", t: "" }],
    gym: [{ id: "1", day: "2026-12-31" }, { id: "2", day: "2027-01-01" }, { id: "3", day: "2027-01-09" }], steps: { "2026-12-31": 9000, "2027-01-02": 8000, "2027-01-03": 7999 } });
  is("made safe: no nameless project, goal or line; an odd picture and dates dropped", [h.projects.map((q) => [q.name, q.look, q.goals.length]), h.projects[1].from, h.quotes.length], [[["2027", "road", 4], ["Odd", "road", 0]], "", 1]);
  const sc = { sky: "storm", pace: 2, name: "x", light: { k: "sun", m: "hop" }, front: { k: "street", v: 0.25, m: "right", y: 30 }, air: { k: "lava" }, who: { k: "car", v: 99, x: 40, z: 2, step: 0 }, far: "hills" };
  is("a picture of his own: only known parts, moves and sizes", H.hlCleanScene(sc), { sky: "storm", pace: 2, light: { k: "sun" }, front: { k: "street", m: "right", v: 0.25, y: 30 }, who: { k: "car", x: 40, z: 2, step: 0 } });
  is("his own kept and shown; without one, the walk", H.cleanHealth({ projects: [{ ...p, look: "own", scene: sc }, { ...p, id: "z", look: "own", scene: { sky: "no" } }] }).projects.map((q) => [q.look, !!q.scene]), [["own", true], ["road", false]]);
  is("an end before its start is dropped", H.cleanHealth({ projects: [{ ...p, by: "2026-01-01" }] }).projects[0].by, "");
  const at = H.hlProjectAt(h, h.projects[0], "2027-01-05");
  is("only what happened inside it, up to today, counts", at.goals.map((q) => [q.v, q.on]), [[1, true], [3, false], [1, false], [1, false]]);
  is("its share is its goals' average", [at.done, at.pct, at.word], [1, 50, "Day 5 of 365"]);
  is("before, the day before, after", ["2026-12-20", "2026-12-31", "2028-01-01"].map((d) => H.hlProjectAt(h, h.projects[0], d).word), ["Starts in 12 days", "Starts tomorrow", "Finished"]);
  is("no goals: 0, not NaN", H.hlProjectAt(h, h.projects[1], "2027-01-05").pct, 0);
  const near = { from: "2027-01-01", by: "", goals: [{ id: "a", text: "x", kind: "count", of: 200, n: 199 }] };
  is("199 of 200 is not 100% yet, 200 is", [199, 200].map((n) => H.hlProjectAt(h, { ...near, goals: [{ ...near.goals[0], n }] }, "2027-01-05").pct), [99, 100]);
  is("a line and who said it", [H.hlQuoteLine("\u201cHunger is hard\u201d \u2014 Cristiano Ronaldo"), H.hlQuoteLine("never out-worked"), H.hlQuoteLine("  ")], [{ t: "Hunger is hard", by: "Cristiano Ronaldo" }, { t: "never out-worked", by: "" }, { t: "", by: "" }]);
  is("kept in a backup, test ones left out", [H.hlOwn({ ...h, projects: [...h.projects, { id: "t", name: "T", goals: [], test: true }] }).projects.length, H.hlOwn(h).quotes.length, H.HL_EMPTY(H.hlBlank())], [2, 1, true]);
}
console.log("8b. goals counted from the other sides");
{
  const T = (pnl, o = {}) => ({ pnl, ...o });
  const crypto = H.hlTradeSums({ "2027-01-05": [T(50, { risk: 1 })], "2027-01-20": [T(-10, { risk: 1 })], "2027-02-03": [T(-40, { risk: 1 })], "2027-03-02": [T(5)] }, { "2027-01-01": [{ amt: 1000 }] }, false);
  is("a day's trades add up", crypto.day, { "2027-01-05": 50, "2027-01-20": -10, "2027-02-03": -40, "2027-03-02": 5 });
  is("risk kept: January within 1%, February 4% lost, March not written down", crypto.kept, { "2027-01": true, "2027-02": false, "2027-03": false });
  const fx = H.hlTradeSums({ "2027-01-08": [T(-20, { side: "long", open: 1.1, close: 1.095, sl: 1.095 })], "2027-02-08": [T(-90, { side: "short", open: 1.1, close: 1.13, sl: 1.11 })] }, {}, true);
  is("forex: stopped at the stop, then far past it", fx.kept, { "2027-01": true, "2027-02": false });
  const idx = H.hlTradeSums({ "2027-02-10": [T(2000000, { risk: 1 })] }, {}, false);
  const ox = { sides: { crypto, idx, fx }, usd: 16000, fin: { spent: { "2027-01-03": 100000, "2027-01-04": 60000, "2026-12-30": 999999 }, under: { "2027-01-03": false, "2027-01-04": true, "2026-12-30": true }, inc: [["2027-01", null, 5000000], ["2027-01", 2, 1000000], ["2026-12", null, 7000000]], goals: [{ id: "g1", name: "Laptop", target: 20000000, saved: 5000000 }] } };
  const p = { from: "2027-01-01", by: "2027-12-31" }, at = (g, today = "2027-03-15", o = ox) => { const a = H.hlGoalAt(H.hlBlank(), p, { of: 1, ...g }, today, o); return [Math.round(a.v), a.on]; };
  is("green months, crypto", at({ kind: "gmonth", side: "crypto", of: 12 }), [1, false]);
  is("green months, all in rupiah (February: +2jt, less $130)", at({ kind: "gmonth", side: "all", of: 2 }), [1, false]);
  is("February with a dollar at 10.000: green", at({ kind: "gmonth", side: "all", of: 2 }, "2027-03-15", { ...ox, usd: 10000 }), [2, true]);
  is("a month that is not over does not count", at({ kind: "gmonth", side: "crypto", of: 1 }, "2027-01-31"), [0, false]);
  is("green days", at({ kind: "gday", side: "crypto", of: 2 }), [2, true]);
  is("profit in dollars", at({ kind: "profit", side: "crypto", of: 100 }), [5, false]);
  is("risk kept, forex", at({ kind: "risk", side: "fx" }), [1, true]);
  is("money left: 6jt in, 160Rb out, December left out", at({ kind: "left", of: 5000000 }), [5840000, true]);
  is("days under the limit", at({ kind: "limit", of: 2 }), [1, false]);
  is("a savings goal", at({ kind: "saved", ref: "g1" }), [5000000, false]);
  is("a savings goal since deleted", at({ kind: "saved", ref: "gone" }), [0, false]);
  is("not read yet: nothing is reached", at({ kind: "gday", side: "all" }, "2027-03-15", null), [0, false]);
  is("before the project starts", at({ kind: "left", of: 1 }, "2026-12-31"), [0, false]);
  is("what is saved is made safe", H.cleanProjects([{ id: 1, name: "X", from: "2027-01-01", goals: [{ id: 1, text: "a", kind: "profit", of: 5, side: "zzz" }, { id: 2, text: "b", kind: "gym", of: 5, side: "fx" }] }])[0].goals.map((g) => [g.kind, g.side]), [["profit", "all"], ["gym", null]]);
}
console.log("9. a quote a day");
{
  const Q = new Function("SCN_NAMES", `const hlDays = ${H.hlDays.toString()};\n${block("const scnRnd = ", "// a skyline in steps")}\n${block("const scnOnce = ", "const scnRect = ")}
    ${block("const SCN_WORDS = ", "// the walk's sky is")}\n${block("const HL_QUOTES = [", "\n];")}\n];\n${block("const hlQuoteFit = ", "const DgHQuote = ")}
    return { HL_QUOTES, hlYear, hlDayLines, hlQuoteFit, scnFor };`)();
  const looks = new Set([...block("const SCN = {", "\n};").matchAll(/^  (\w+): \{ name/gm)].map((m) => m[1])), n = Q.HL_QUOTES.length, days = Array.from({ length: 3 * n }, (_, i) => i);
  is("enough lines for a year", n >= 366, true);
  is("no line twice in the list", new Set(Q.HL_QUOTES.map((q) => q[0].toLowerCase().replace(/[^a-z]/g, ""))).size, n);
  is("every line's picture exists", Q.HL_QUOTES.filter((q) => !looks.has(q[3])), []);
  is("every picture has a line", [...looks].filter((l) => !Q.HL_QUOTES.some((q) => q[3] === l)), []);
  const big = days.map((d) => Q.hlDayLines([], d, () => 20)[0]);
  is("a year without a repeat, whichever day it starts", days.slice(0, 2 * n).every((d) => new Set(big.slice(d, d + 366).map((q) => q.t)).size === 366), true);
  is("never yesterday's picture or person", big.filter((q, i) => i && (q.look === big[i - 1].look || q.by === big[i - 1].by)).map((q) => q.t), []);
  const mine = [{ t: "One of mine.", by: "" }, { t: "Another.", by: "" }], own = days.map((d) => Q.hlDayLines(mine, d, () => 20)[0].t);
  is("every third day is one of his own, in turn", own.slice(0, 7).map((t) => mine.findIndex((q) => q.t === t)), [0, -1, -1, 1, -1, -1, 0]);
  for (const [w, room] of [[130, 60], [170, 90], [250, 110], [420, 160]]) {
    const got = days.map((d) => Q.hlDayLines([], d, (t) => Q.hlQuoteFit(`“${t}”`, w, room))), t = got.map((q) => q[0].t);
    is(`a new line every day in a box of ${w} x ${room} (${Q.HL_QUOTES.filter((q) => Q.hlQuoteFit(`“${q[0]}”`, w, room)).length} of ${n} fit, ${new Set(t.slice(0, 365)).size} different in a year)`, t.filter((q, i) => i && q === t[i - 1]).length, 0);
  }
}

console.log(`\n${checks - fails} of ${checks} checks pass${fails ? `, ${fails} FAIL` : ""}`);
process.exit(fails ? 1 : 0);
