// news-image-20261206 — "The World in One Day".
//
// Deterministic front-page renderer. It copies the pre-built 1024x1024
// front page (entry.png, in this same directory) byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output). Stdlib only: no
// network, no randomness, no image libraries, so a second run writes
// the exact same bytes as the first.
//
// The picture itself was composed once, offline, from four AI-generated
// photo panels and the verified headlines of 6 December 2026 (see
// README.md). This program does not regenerate or alter it; it only
// delivers it, and checks it against the bounty gates while doing so.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");

// Bounty gates (RULES.txt): whole PNG or JPEG at most 1 MiB, at most
// 1024x1024 px. The program warns on stderr if the image ever breaks
// either gate, so a bad build is loud instead of silent.
const MAX_BYTES = 1024 * 1024;
const MAX_PX = 1024;

const buf = readFileSync(SRC);

// A PNG starts with the 8-byte signature 89 50 4E 47 0D 0A 1A 0A.
// Refuse anything else rather than copying a non-PNG to the grader.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
if (!buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG file");
}

// The first chunk of a well-formed PNG is always IHDR (bytes 12-15).
// Without this check the width/height reads below could silently
// parse the wrong chunk of a malformed file.
if (buf.length < 24 || buf.subarray(12, 16).toString("ascii") !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}

if (buf.length > MAX_BYTES) {
  console.error(
    `warn: entry.png is ${buf.length} bytes, over the 1 MiB gate`,
  );
}

// Parse the PNG IHDR chunk: width and height are big-endian u32s at
// byte offsets 16 and 20. No decoder needed for this one check.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > MAX_PX || height > MAX_PX) {
  console.error(
    `warn: entry.png is ${width}x${height}, over the 1024x1024 gate`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, OUT);

// Fail loudly if the copy is ever short, instead of handing the
// grader a truncated image.
const after = statSync(OUT);
if (after.size !== buf.length) {
  throw new Error(
    `copy mismatch: wrote ${after.size} bytes, expected ${buf.length}`,
  );
}
