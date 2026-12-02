// Midnight Hot-Honey Cheddar Toast — make.fun "The Midnight Toast Recipe Contest".
//
// One slice of sourdough, four pantry staples, five minutes: butter, mature
// cheddar, honey and chilli flakes. The grill blisters the cheese, the honey
// turns amber in the cracks, and the chilli wakes the whole thing up.
//
// The program writes the recipe below to out/entry.txt (or $MAKEFUN_OUTPUT_DIR)
// so the contest gate can read it: UTF-8 text, 1-600 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The recipe, exactly as it goes before the judge. Keep this text tight and
// vivid: one slice, four pantry ingredients, steps a first-time cook can
// follow with no special equipment.
const ENTRY = `Midnight Hot-Honey Cheddar Toast
One thick slice of sourdough, buttered with 1 tablespoon of butter. Pile on a generous handful of grated mature cheddar and grill for 2 minutes, until it bubbles and blisters at the edges. Drizzle over 1 teaspoon of honey and scatter a pinch of chilli flakes. Sweet, salty, and warm with a slow heat: the cheese pulls in strings, the honey turns amber in the cracks, and the chilli wakes the whole thing up. Eat it standing in the kitchen, straight off the board, while it is still too hot to hold.`;

// The contest gate: the entry must be 1-600 characters of UTF-8 text, and
// more than whitespace. This recipe is 531 characters, comfortably inside.
const MIN_CHARS = 1;
const MAX_CHARS = 600;

function entryIsValid(text: string): boolean {
  return (
    text.length >= MIN_CHARS &&
    text.length <= MAX_CHARS &&
    text.trim().length > 0
  );
}

function outputFile(): string {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "out");
  mkdirSync(outDir, { recursive: true });
  return join(outDir, "entry.txt");
}

function main(): void {
  if (!entryIsValid(ENTRY)) {
    console.error(
      `entry is ${ENTRY.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
    process.exit(1);
  }
  const outFile = outputFile();
  writeFileSync(outFile, ENTRY);
  console.log(ENTRY);
}

main();
