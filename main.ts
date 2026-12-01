// Entry for make.fun bounty u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0:
// writes one short pitch for the 1 kg high-protein pizza recipe to entry.txt.
// Protein maths: 200 g Greek yogurt (20 g) + 200 g flour (20 g) = 40 g in the
// dough; 200 g grilled chicken 62 g; 150 g mozzarella 33 g; 30 g Parmesan 11 g;
// tomato sauce ~1 g. Total 147 g across the whole kilo.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza. 147 grams of protein. Zero compromise. " +
  "The dough is 200 g Greek yogurt kneaded into 200 g flour — 40 g of protein, " +
  "rolled thin and baked golden and chewy at 220°C. Then rich tomato passata, " +
  "150 g mozzarella bubbling brown at the edges (33 g), 200 g smoky grilled " +
  "chicken (62 g), and a snowfall of Parmesan (11 g). " +
  "40 + 62 + 33 + 11 = 146, plus a gram from the sauce: 147 g in the whole kilo. " +
  "One supermarket shop, one tray, one home oven, 25 minutes. " +
  "Slice it, share it, or eat the lot — pizza that pulls its weight.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
    chmodSync(outDir, 0o755);
    const text = PITCH.trim();
    const target = join(outDir, "entry.txt");
    writeFileSync(target, text + "\n", { encoding: "utf8", mode: 0o644 });
    chmodSync(target, 0o644);
  } catch (err) {
    console.error("entry write failed:", err instanceof Error ? err.message : String(err));
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true, mode: 0o755 });
      chmodSync(fallback, 0o755);
      const fallbackTarget = join(fallback, "entry.txt");
      writeFileSync(fallbackTarget, PITCH.trim() + "\n", {
        encoding: "utf8",
        mode: 0o644,
      });
      chmodSync(fallbackTarget, 0o644);
    } catch {
      // Nothing more we can do; still exit 0 per entry rules.
    }
  }
}

main();
