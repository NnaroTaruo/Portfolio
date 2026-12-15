import { projectTopics, starters, topics, unknown, type Answer, type Topic } from "./chat-answers";
import { projects } from "./projects";

export type Reply = { answer: Answer; context: string; basic?: boolean };
export type Assistant = {
  ask: (question: string, context: string) => Promise<Reply>;
  dispose: () => void;
};

const catalog: Record<string, Topic> = {
  ...topics,
  ...Object.fromEntries(projects.map((project, index) => [project.name.toLowerCase(), projectTopics[index]])),
  unknown: { ...unknown, examples: [] },
};

// Keep starter prompts usable if the browser has WebAssembly or workers disabled.
function basicReply(question: string): Reply {
  const text = question.toLowerCase();
  const match = Object.values(catalog).find(item => item.examples.some(sample => sample.toLowerCase() === text));
  const answer = match === topics.projects || text === "compare his projects"
    ? topics.projects
    : { ...(match ?? unknown), suggestions: starters };
  return { answer, context: "", basic: true };
}

export function createAssistant(): Assistant {
  let worker: Worker | undefined;
  let pending: ((reply: Reply | null) => void) | undefined;
  let timer: ReturnType<typeof setTimeout>;

  function dispose() {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
    pending?.(null);
    pending = undefined;
  }

  // The form permits only one outstanding turn. Resolve it even on a worker
  // error so visitors can still navigate the portfolio through the suggestions.
  function request(data: object, transfer: Transferable[] = []) {
    return new Promise<Reply | null>(resolve => {
      if (!worker) return resolve(null);
      pending = resolve;
      timer = setTimeout(dispose, 6000);
      worker.postMessage(data, transfer);
    });
  }

  async function start() {
    try {
      worker = new Worker("/chat/worker.mjs", { type: "module" });
      worker.onerror = dispose;
      worker.onmessage = ({ data }) => {
        if (data.failed) return dispose();
        clearTimeout(timer);
        pending?.(data.ready ? null : data);
        pending = undefined;
      };
      const model = await fetch("/chat/potion-2m-en.bin", { signal: AbortSignal.timeout(4500) })
        .then(response => response.ok ? response.arrayBuffer() : null)
        .catch(() => null);
      await request({ catalog: { topics: catalog, projects }, model }, model ? [model] : []);
    } catch {
      dispose();
    }
  }

  const ready = start();
  return {
    dispose,
    async ask(question, context) {
      await ready;
      const result = await request({ question, context });
      return result ?? basicReply(question);
    },
  };
}
