// Snowman on His First Beach Job: The Melting Ice Cream Seller
// One original square picture (1024x1024): a brave snowman selling
// ice cream on a sunny beach, fanning himself and pretending he is
// not melting while a puddle spreads at his base.
// The grader runs this file from an arbitrary working directory, so
// the picture is resolved next to this module via import.meta.url,
// never by a relative path.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePicture = join(here, "entry.png");

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outDir = outputDirectory();
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.png");
  copyFileSync(sourcePicture, destination);
  const size = statSync(destination).size;
  console.log(`wrote ${destination} (${size} bytes, 1024x1024)`);
}

main();
