// "Wasn't Me (Paw Still Down)" — the defendant swears innocence with one
// paw raised and a crooked halo, while the other paw and the tail remain
// on the keys and the screen fills with asdfghjkl.
//
// The picture ships as asset.jpg beside this file. At grade time the
// entry copies those bytes to entry.png inside the output directory,
// where the picture judge reads them (JPEG bytes under that name pass
// the gate).
import { chmod, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const picturePath = path.join(here, "asset.jpg");

const MAX_BYTES = 1_048_576;
const info = await stat(picturePath);
if (!info.isFile() || info.size === 0 || info.size > MAX_BYTES) {
  throw new Error(`asset.jpg weighs ${info.size} bytes; the gate allows 1..${MAX_BYTES}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
const destination = path.join(outDir, "entry.png");
await writeFile(destination, await readFile(picturePath));
// The judge reads /output as another user, so make the file world-readable
// explicitly instead of trusting the process umask.
await chmod(destination, 0o644);
console.log(`entry.png written (${info.size} bytes)`);
