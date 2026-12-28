// End-of-January re-measure (and any month after): reads the weekly
// ai_visibility_checks rows (read-only) and compares the weeks before the
// 28 Dec 2026 pages went live with the weeks after.
//   node monthly-ai-check/remeasure.mjs            # default split 2026-12-29
//   node monthly-ai-check/remeasure.mjs 2027-02-01  # other split date
// Needs ~/reviewell-removal-preview/.env.local (Supabase URL + secret key) and
// that checkout's node_modules. Prints no answers, only counts.
import fs from "node:fs";
import { createRequire } from "node:module";
const repo = `${process.env.HOME}/reviewell-removal-preview`;
const { createClient } = createRequire(`${repo}/package.json`)("@supabase/supabase-js");
const env = Object.fromEntries(fs.readFileSync(`${repo}/.env.local`, "utf8").split("\n").filter((l) => /^[A-Z_]+=/.test(l)).map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, "")]; }));
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const split = process.argv[2] ?? "2026-12-29";
// The two target questions of the 28 Dec pages, plus the other vendor/cost prompts.
const TARGETS = { E1: "which services work (comparison page)", W2: "services worldwide (comparison page)", W3: "cost worldwide (cost guide)", N4: "kost NL (cost guide)", E4: "vendor BE", N2: "vendor NL" };
const { data, error } = await sb.from("ai_visibility_checks").select("run_on,engine,prompt_id,named,cited,our_url,error").order("run_on");
if (error) { console.error(error.message); process.exit(1); }
const ok = data.filter((r) => !r.error);
const runs = [...new Set(ok.map((r) => r.run_on))];
console.log("Per weekly run (answers / named / cited):");
for (const d of runs) { const rows = ok.filter((r) => r.run_on === d); console.log(`  ${d}${d >= split ? " (after)" : ""}  ${rows.length} / ${rows.filter((r) => r.named).length} / ${rows.filter((r) => r.cited).length}`); }
const side = (after) => ok.filter((r) => (r.run_on >= split) === after);
const rate = (rows, k) => (rows.length ? `${rows.filter((r) => r[k]).length}/${rows.length} (${Math.round((100 * rows.filter((r) => r[k]).length) / rows.length)}%)` : "–");
console.log(`\nBefore vs after ${split}:`);
console.log(`  all prompts   named ${rate(side(false), "named")} → ${rate(side(true), "named")}   cited ${rate(side(false), "cited")} → ${rate(side(true), "cited")}`);
for (const [id, label] of Object.entries(TARGETS)) {
  const b = side(false).filter((r) => r.prompt_id === id), a = side(true).filter((r) => r.prompt_id === id);
  console.log(`  ${id.padEnd(3)} ${label.padEnd(38)} named ${rate(b, "named")} → ${rate(a, "named")}   cited ${rate(b, "cited")} → ${rate(a, "cited")}`);
}
const urls = {};
for (const r of side(true)) if (r.our_url) urls[r.our_url] = (urls[r.our_url] ?? 0) + 1;
console.log("\nreviewell.com pages cited after the split:", Object.entries(urls).sort((x, y) => y[1] - x[1]).map(([u, n]) => `${u} (${n})`).join(", ") || "none yet");
