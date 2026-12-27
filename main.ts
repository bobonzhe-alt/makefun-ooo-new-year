import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, inbox-zero theme: the inbox stays shut until January 2.
const reply =
  "Out of office for New Year's Day — I'm achieving inbox zero the honest way, by not opening it until January 2, when the confetti is swept, my resolutions are dead, and your email can join the casualties.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${reply}\n`, "utf8");
