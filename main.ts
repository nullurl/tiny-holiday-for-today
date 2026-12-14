// Name a Tiny Holiday for Today — a name plus a way to celebrate it,
// the whole entry inside 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

type Holiday = { name: string; celebration: string };

const today: Holiday = {
  name: "Pocket Lint Appreciation Day",
  celebration:
    "empty one pocket, arrange the lint into a tiny cloud, and thank it for traveling with you all year",
};

function render(holiday: Holiday): string {
  return `${holiday.name}: ${holiday.celebration}.`;
}

// Name first, then the doable-today celebration, per the judge brief.
const entry = render(today);
const MAX_CHARS = 140;

if (entry.trim().length === 0) throw new Error("holiday entry is blank");
if (entry.length > MAX_CHARS) {
  throw new Error(`holiday entry runs ${entry.length} chars, over the ${MAX_CHARS} gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
console.log(entry);
console.log(`(${entry.length} of ${MAX_CHARS} characters used)`);
