import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const runtime = dirname(createRequire(import.meta.url).resolve("@micropython/micropython-webassembly-pyscript"));
const target = "public/chat/runtime";
await mkdir(target, { recursive: true });
for (const file of ["micropython.mjs", "micropython.wasm"]) {
  await copyFile(join(runtime, file), join(target, file));
}
