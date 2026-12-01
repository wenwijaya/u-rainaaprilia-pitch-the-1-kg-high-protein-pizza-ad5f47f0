# Pitch the 1 kg High-Protein Pizza

[![make.fun](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/c/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/wenwijaya/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/c/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/wenwijaya/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/c/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

Entry for the [make.fun](https://make.fun/c/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) bounty **Pitch the 1 kg High-Protein Pizza** (`u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0`).

## What it does

`main.ts` writes one short pitch for the 1 kg high-protein pizza recipe to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, or `./output` by default). The pitch names the ingredients and amounts behind the protein — a Greek-yogurt dough, mozzarella, grilled chicken and Parmesan — adds the maths up to 147 g of protein across the whole kilo, and sells the eating: golden chewy crust, rich tomato sauce, bubbling cheese, smoky chicken, all from one supermarket shop in a home oven in 25 minutes.

## Run it

```sh
node main.ts
```

Requires Node 22 or later (TypeScript runs as-is). Writes `output/entry.txt`, 1–600 characters of UTF-8 text. Exits 0 even if writing fails after a best-effort fallback.

## License

MIT — see [LICENSE](LICENSE).
