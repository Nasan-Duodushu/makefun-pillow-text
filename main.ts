// Your Pillow Texts You at Midnight — 140 chars max, ends with a period.
// Revised: custody-of-dreams closer instead of a generic complaint.
import { mkdirSync, writeFileSync } from "node:fs";

const grievances = ["You drooled on me", "stole my cool side"];
const line =
  `${grievances.join(", ")}, and still text your ex — ` +
  "I deserve custody of the good dreams.";

if (line.length > 140 || !line.endsWith(".")) throw new Error("gate failed");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line.length, line);
