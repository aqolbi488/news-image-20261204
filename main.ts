// The World in One Day — Friday 4 December 2026 (Node 22, standard library only).
// The judged picture is the entry.png stored next to this file; this program
// places a byte-for-byte copy at /output/entry.png (MAKEFUN_OUTPUT_DIR overrides
// the folder for local runs) and warns on stderr if the picture breaks the gate caps.
import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourcePath = fileURLToPath(new URL('./entry.png', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
copyFileSync(sourcePath, join(outDir, 'entry.png'));

const sizeBytes = statSync(sourcePath).size;
const head = readFileSync(sourcePath).subarray(0, 32);
const isPng = head.length >= 24 && head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
console.error(`gate check — entry.png is ${sizeBytes} bytes at ${width}x${height}px; limits are 1048576 bytes and 1024x1024px`);
if (sizeBytes > 1048576) console.error('warning: picture is over the 1 MiB gate cap');
if (!isPng) console.error('warning: picture does not start with a PNG signature');
if (width > 1024 || height > 1024) console.error('warning: picture is over the 1024x1024 gate cap');
