// Entry for make.fun "The Midnight Toast Recipe Contest" bounty: one short
// toast recipe on a single slice of bread with at most four pantry
// ingredients, 1-600 characters. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = `Midnight Hot-Honey Cheddar Toast
One thick slice of sourdough, buttered with 1 tablespoon of butter. Pile on a generous handful of grated mature cheddar and grill for 2 minutes, until it bubbles and blisters at the edges. Drizzle over 1 teaspoon of honey and scatter a pinch of chilli flakes. Sweet, salty, and warm with a slow heat: the cheese pulls in strings, the honey turns amber in the cracks, and the chilli wakes the whole thing up. Eat it standing in the kitchen, straight off the board, while it is still too hot to hold.`;

const MIN_CHARS = 1;
const MAX_CHARS = 600;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");
const outFile = join(outDir, "entry.txt");

if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  console.error(
    `entry is ${ENTRY.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY);
console.log(ENTRY);
