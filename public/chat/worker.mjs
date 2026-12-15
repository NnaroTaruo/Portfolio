import { loadMicroPython } from "./runtime/micropython.mjs";

let ask;

async function start({ catalog, model }) {
  const [python, source] = await Promise.all([
    loadMicroPython({ heapsize: 10 * 1024 * 1024 }),
    fetch("./alon.py").then(response => {
      if (!response.ok) throw Error("Python source unavailable");
      return response.text();
    }),
  ]);
  if (model) python.FS.writeFile("/potion.bin", new Uint8Array(model));
  // Only the local module is executable. Questions cross the boundary as strings.
  python.runPython(source);
  python.globals.get("configure")(JSON.stringify(catalog), !!model);
  if (model) python.FS.unlink("/potion.bin");
  ask = python.globals.get("ask");
}

self.onmessage = async ({ data }) => {
  try {
    if (data.catalog) {
      await start(data);
      self.postMessage({ ready: true });
    } else {
      self.postMessage(JSON.parse(ask(data.question, data.context)));
    }
  } catch {
    self.postMessage({ failed: true });
  }
};
