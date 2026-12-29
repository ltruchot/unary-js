// Does "100" rewrite to "1" with the rules of {K, a => b => c => d => c(b(d))(a)}?
const rules = [
  ["", "01"],
  ["011", "1"],
  ["00", "01"],
  ["010", "001"],
  ["1", "0001"],
] as const;
const MAX_LENGTH = Number(process.argv[2] ?? 30);
const MAX_STATES = Number(process.argv[3] ?? 3000000);
const from = new Map<string, string>([["100", ""]]);
let frontier = ["100"];
let depth = 0;
while (frontier.length > 0 && !from.has("1") && from.size < MAX_STATES) {
  const next: string[] = [];
  for (const s of frontier)
    for (const [left, right] of rules) {
      for (let i = 0; i + left.length <= s.length; i += 1) {
        if (s.startsWith(left, i)) {
          const out = s.slice(0, i) + right + s.slice(i + left.length);
          if (out.length <= MAX_LENGTH && !from.has(out)) {
            from.set(out, s);
            next.push(out);
          }
        }
      }
    }
  frontier = next;
  depth += 1;
}
console.log("states", from.size, "depth", depth, "found", from.has("1"));
if (from.has("1")) {
  const path = [];
  let s = "1";
  while (s !== "") {
    path.push(s);
    s = from.get(s) ?? "";
  }
  console.log(path.reverse().join(" -> "));
}
