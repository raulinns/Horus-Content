import { simulate } from "./gg.mjs";
const G = "DBA>U1, DBA>U2, U1>U3, U2>U3, U3>U4, U1>U5";
const hold = (f) => [...f.held].filter((u) => u !== "DBA").sort().join(",");
const cases = [
  ["ganda cascade", () => simulate(G, "DBA>U1", "CASCADE"), "U2,U3,U4", "U1,U5", "DBA>U2,U2>U3,U3>U4"],
  ["ganda restrict", () => simulate(G, "DBA>U1", "RESTRICT"), "U1,U2,U3,U4,U5", "", null],
  ["siklus", () => simulate("DBA>U1, U1>U2, U2>U3, U3>U2", "U1>U2", "CASCADE"), "U1", "U2,U3", ""],
  ["dua", () => simulate(G, "DBA>U1, DBA>U2", "CASCADE"), "", "U2,U3,U4", ""],
  ["leaf restrict ok", () => simulate(G, "U3>U4", "RESTRICT"), "U1,U2,U3,U5", "U4", null],
  ["no revoke", () => simulate(G, "", "CASCADE"), "U1,U2,U3,U4,U5", "", null],
];
let bad = 0;
for (const [name, fn, expHold, expLost, expEdges] of cases) {
  const f = fn().at(-1);
  const e = f.edges.map((x) => `${x.from}>${x.to}`).join(",");
  const ok = hold(f) === expHold && f.lost.slice().sort().join(",") === expLost && (expEdges === null || e === expEdges);
  bad += !ok; console.log(ok ? "OK  " : "FAIL", name, "|", hold(f), "| lost", f.lost.join(","), "|", e, "|", f.text);
}
for (const [name, g, r, m] of [["grantor not holding", "U1>U2", "", "CASCADE"], ["bad token", "DBA-U1", "", "CASCADE"], ["revoke missing", G, "U2>U5", "CASCADE"], ["self", "DBA>DBA", "", "CASCADE"], ["to root", "DBA>U1, U1>DBA", "", "CASCADE"], ["dup", "DBA>U1, DBA>U1", "", "CASCADE"], ["too many", Array.from({length: 17}, (_, i) => `DBA>U${i}`).join(","), "", "CASCADE"]]) {
  try { simulate(g, r, m); console.log("FAIL invalid accepted", name); bad++; } catch (err) { console.log("OK   invalid", name, "->", err.message); }
}
console.log("bad:", bad);
