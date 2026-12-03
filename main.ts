// Boost-X Daily 2 Dec entry runner (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json: each one quotes
// or replies directly to a different @makefunai pool post, all four from the
// same public account (@RAprnty), each carrying make.fun and the play code
// makefun-bee-palm-headland in its own words. Nothing this program writes is
// scored: the house reads POSTS.json from the repository and the posts from X.
//
// All this program does is hand the list over to the grader's output folder:
// it reads POSTS.json from the bot directory, checks that it really holds a
// posts list, and writes those exact bytes to the output directory. The copy
// is byte for byte, so the same input always yields the same output and the
// grader's two runs agree. It exits 0 on success and 1 when the list cannot
// be read or is not shaped right.
//
// Local check (mirrors the grader's environment variables):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

const listingText = readFileSync(inputPath, "utf8");
const listing: unknown = JSON.parse(listingText);
const posts = (listing as { posts?: unknown } | null)?.posts;
if (typeof listing !== "object" || listing === null || !Array.isArray(posts)) {
  console.error("POSTS.json must be an object holding a posts list");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, listingText);
