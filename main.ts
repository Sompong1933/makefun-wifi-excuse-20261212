// The Wi-Fi's own excuse for dropping the connection, in one line.
// Final angle: the router did not fail — it briefly eloped with the
// neighbour's printer, which uses its full SSID and asks far less of it
// than a household streaming 4K from the bathroom.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "I didn't drop you — I eloped with the neighbour's printer for six minutes; it calls me by my full SSID and never once demands 4K from the bathroom.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
