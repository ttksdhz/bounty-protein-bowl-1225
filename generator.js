// generator.js — deterministic generator for the protein-bowl entry.
// Prints the exact entry text (and nothing else) to stdout.
// No randomness, no I/O besides stdout: byte-identical on every run.
const ENTRY =
  "Mix 1 cup Greek yogurt, 2 tbsp peanut butter, 1 sliced banana, " +
  "sprinkle 1 tbsp chia seeds, drizzle honey\u2014" +
  "5-minute protein power bowl!";

process.stdout.write(ENTRY);
