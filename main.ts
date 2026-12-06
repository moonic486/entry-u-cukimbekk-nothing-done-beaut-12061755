// program/v1 entrypoint: write one standup line to /output/entry.txt.
// The line is the whole entry: an engineer's standup after a day of nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "No ticket moved, but I got a 47-comment PR down to LGTM by deleting the line everyone argued over. It was the feature.";

const outDir = process.env.MAKEFUN_OUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);
