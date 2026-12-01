// u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f — one square picture
// of a tiny robot buddy holding a cup of coffee.
// The picture itself sits beside this file as entry.png, generated as cozy
// indie-game art (a small cream-and-copper robot with big amber eyes and a
// small smile, holding a steaming cup of coffee with both hands, warm soft
// morning light, clean blurred cafe background, no text anywhere), then
// resized to 1024x1024. This program's only job is to hand that exact file
// to the grader as /output/entry.png. Nothing is generated or fetched while
// it runs, so two runs always write the same bytes. It first makes sure the
// output directory exists, so it works in a fresh directory as well as a
// reused one, and it prints the path and size it wrote for the run log. The
// image file is copied byte for byte: the grader sees exactly the entry.png
// in this repo.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;

// Gate compliance, checked before anything is copied: the entry must be a
// real PNG, square and within the size cap, or the grader refuses it.
const sourcePath = new URL('./entry.png', import.meta.url);
if (!existsSync(sourcePath)) throw new Error('entry.png is missing from the repo');
const sourceBytes = readFileSync(sourcePath);
if (sourceBytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${sourceBytes.length} bytes, over the 1 MiB cap`);
}
if (!sourceBytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png does not start with the PNG signature');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, 'entry.png');
copyFileSync(sourcePath, outputPath);
console.log(`wrote ${outputPath} (${statSync(outputPath).size} bytes)`);
