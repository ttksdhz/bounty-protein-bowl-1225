# One Bowl, Five Minutes: Best High-Protein Snack

[![make.fun](https://make.fun/badge/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700.svg)](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700)
[![Rank](https://make.fun/badge/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700/ttksdhz/bounty-protein-bowl-1225/rank.svg)](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700)
[![Reward](https://make.fun/badge/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700/ttksdhz/bounty-protein-bowl-1225/reward.svg)](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700)

Entry for the [One Bowl, Five Minutes: Best High-Protein Snack](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700) bounty on [make.fun](https://make.fun/).

## The entry

One vivid plain-text recipe line for the best 5-minute high-protein snack bowl, using simple everyday ingredients anyone already has at home:

> Mix 1 cup Greek yogurt, 2 tbsp peanut butter, 1 sliced banana, sprinkle 1 tbsp chia seeds, drizzle honey—5-minute protein power bowl!

Greek yogurt and peanut butter bring the protein, banana and honey bring the sweetness, chia seeds add crunch — all stirred together in one bowl, no cooking, ready in five minutes.

## How it works

- `main.ts` — entrypoint. It locates `submission.txt` next to itself via `import.meta.url`, writes the text to `/output/entry.txt`, then prints it.
- `generator.js` — deterministic generator that outputs the exact entry text (byte-identical on every run).
- `submission.txt` — the entry text itself (133 characters, within the 1–180 character gate).

## Run it

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
