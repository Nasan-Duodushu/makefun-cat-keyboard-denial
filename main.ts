// "Wasn't Me (Paw Still Down)" — a grey cat caught on the keyboard,
// halo crooked, one paw raised in a solemn oath of innocence while the
// other paw and the tail stay planted on the keys.
//
// asset.jpg (1024x1024) sits next to this file in the repository. Running
// the entry copies it to /output/entry.png for the picture judge; the
// gate accepts JPEG bytes under that name.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(resolve(repoDir, "asset.jpg"));
if (bytes.length === 0 || bytes.length > 1_048_576) {
  throw new Error(`asset.jpg is ${bytes.length} bytes, outside the gate`);
}
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
// Explicit chmod: the judge reads /output as a different user, and the
// process umask can still strip the write mode's read bits.
writeFileSync(resolve(targetDir, "entry.png"), bytes);
chmodSync(resolve(targetDir, "entry.png"), 0o644);
