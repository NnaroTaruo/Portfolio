// Optional rebuild of the committed chat asset. No model download during Next.js builds.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const revision = "389b9f64be5aa4ae7a6bc6fe95ef20ce485ae5da";
const source = `https://huggingface.co/minishlab/potion-base-2M/resolve/${revision}`;
const local = process.argv[2];

async function load(name, hash) {
  const data = local
    ? await readFile(join(local, name))
    : Buffer.from(await (await fetch(`${source}/${name}`)).arrayBuffer());
  if (createHash("sha256").update(data).digest("hex") !== hash) throw Error(`Unexpected ${name}`);
  return data;
}

const tokenizer = await load("tokenizer.json", "e67e803f624fb4d67dea1c730d06e1067e1b14d830e2c2202569e3ef0f70bb50");
const weights = await load("model.safetensors", "f95ffde02ad06f63ae38eb9d400038cd5ccaf8411ec3cb650c6025113f96cbb8");
const offset = 8 + Number(weights.readBigUInt64LE());

// Keep whole English words. A common scale preserves the model's relative token weights.
const words = Object.entries(JSON.parse(tokenizer).model.vocab).filter(([word]) => /^[a-z]{2,}$/.test(word));
const table = Buffer.alloc(words.length * 64);
for (const [row, [, id]] of words.entries()) {
  for (let col = 0; col < 64; col++) {
    const value = weights.readFloatLE(offset + 4 * (id * 64 + col));
    table.writeInt8(Math.round(value * 2.4), row * 64 + col);
  }
}

const dictionary = Buffer.from(words.map(([word]) => word).join("\n") + "\0");
await writeFile("public/chat/potion-2m-en.bin", Buffer.concat([dictionary, table]));
