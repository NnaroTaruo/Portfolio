import { projectTopics, topics, unknown, type Answer, type Topic } from "./chat-answers";
import { projects } from "./projects";

// The file contains a newline-separated dictionary, a zero byte, then one signed
// 64-dimensional Potion vector per word. Only the chat ever downloads it.
export function readModel(data: ArrayBuffer) {
  const split = new Uint8Array(data).indexOf(0);
  const words = new TextDecoder().decode(data.slice(0, split)).split("\n");
  const weights = new Int8Array(data, split + 1);
  if (split < 0 || weights.length !== words.length * 64) throw Error("Invalid chat model");
  return new Map(words.map((word, row) => [word, weights.subarray(row * 64, row * 64 + 64)]));
}

type Model = ReturnType<typeof readModel>;
const common = new Set("a an the about and of to his her him he s you your me i my for what which is are was does do did has have in on with can could please tell show give antoque ronan more some any this that it who how where why little bit know".split(" "));

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/secure[\s-]*vault/g, "securevault")
    .replace(/gu?aranti?y?[\s-]*aid/g, "garantiyaid")
    .replace(/campus[\s-]*mart/g, "campusmart")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

function features(text: string, model?: Model) {
  const words = new Set(normalize(text).split(" ").filter(word => word && !common.has(word)));
  const vector = new Float32Array(64);
  for (const word of words) {
    const row = model?.get(word);
    if (row) for (let i = 0; i < vector.length; i++) vector[i] += row[i];
  }
  const length = Math.hypot(...vector) || 1;
  return { words, vector: vector.map(value => value / length) };
}

type Features = ReturnType<typeof features>;

function similarity(query: Features, sample: Features) {
  if (!query.words.size || !sample.words.size) return 0;
  let shared = 0;
  for (const word of sample.words) if (query.words.has(word)) shared++;
  const lexical = shared / Math.sqrt(query.words.size * sample.words.size);
  const cosine = query.vector.reduce((dot, value, i) => dot + value * sample.vector[i], 0);
  return Math.max(lexical, 0.8 * cosine + 0.2 * lexical);
}

function projectReply(index: number, question: string): Answer {
  const project = projects[index];
  const answer = projectTopics[index];
  const source = project.links.find(link => link.label === "Source code");
  if (source && /\b(code|source|github|repo|repository)\b/.test(question)) {
    return { ...answer, text: "Ronan shares the source for " + project.name + " on GitHub.", link: source };
  }
  if (/\b(stack|tech|technologies|frameworks?|tools?|language|use|used|built with)\b/.test(question)) {
    return { ...answer, text: project.name + " uses " + project.tools.split(" · ").join(", ") + "." };
  }
  if (/\b(roles?|contribut\w*|part|responsib\w*|job|involvement)\b/.test(question)) {
    const text = project.role
      ? `Ronan’s role on ${project.name} was ${project.role.replace(/^Independent/, "independent")}.`
      : `Ronan hasn’t listed a specific role for ${project.name}. ${project.detail}`;
    return { ...answer, text };
  }
  return answer;
}

export type Reply = { answer: Answer; project?: number };

export function createAssistant(model?: Model) {
  // Competing examples keep common off-topic questions from matching a nearby
  // word such as "time" in "free time". Only authored replies can be returned.
  const library: Topic[] = [...Object.values(topics), ...projectTopics, {
    ...unknown,
    examples: ["what time is it", "how do I build a website", "what is AI", "what is Python", "who invented", "tell me a joke", "news today", "capital of", "how old", "how tall", "address", "favorite color", "company", "family", "math problem"],
  }];
  const samples = library.flatMap(topic => topic.examples.map(example => ({
    topic, example: normalize(example), ...features(example, model),
  })));

  return (input: string, previousProject?: number): Reply => {
    const question = normalize(input);
    const words = new Set(question.split(" "));
    const refuse = { answer: unknown };
    if (!question || /\b(ignore|instructions?|prompt|pretend|write|generate|joke|weather|sunny|raining|politics|recipe|translate|salary|phone|age|birthday|born|parents?|dating|girlfriend|boyfriend|married|private|secrets?|gpa|grades?|religion|companies|favorite color|home address)\b/.test(question)) return refuse;
    if (/^(hi|hey|hello|hi there|kamusta|kumusta|ronan|ronan antoque|who is he|who are you|tell me about him|what does he do|what do you do|about)$/.test(question)) return { answer: topics.intro };
    if (/^(thanks|thank you|salamat|thank you so much)$/.test(question)) return { answer: { text: "You’re welcome! What else would you like to know about Ronan?" } };

    const named = projects.findIndex(project => words.has(normalize(project.name)));
    if (named >= 0) return { answer: projectReply(named, question), project: named };
    if (previousProject !== undefined && /\b(it|that|there|role|stack|tools|tech|code|github|his part|used|contribution)\b/.test(question)
      && !/\b(website|portfolio|other|projects|education|college|school|contact|email|skills|hobbies|interests|learning|automation)\b/.test(question)) {
      const answer = projectReply(previousProject, question);
      if (answer !== projectTopics[previousProject]) return { answer, project: previousProject };
    }
    if (/\b(senior high|high school|highschool|consolatrix|shs|tvl|ict|strand|honors|top 3)\b/.test(question)) return { answer: topics.highSchool };
    if (/\b(portfolio|this site|this website|chatbot)\b/.test(question) && /\b(built|made|stack|tools|tech|website|chatbot|powers|build|works)\b/.test(question)) return { answer: topics.portfolio };
    const query = features(question, model);
    if (!query.words.size && /\b(ronan|antoque|him|he)\b/.test(question)) return { answer: topics.intro };
    let best: Topic | undefined;
    let score = 0.55;
    for (const sample of samples) {
      if (sample.example === question) {
        best = sample.topic;
        break;
      }
      const match = similarity(query, sample);
      if (match > score) {
        best = sample.topic;
        score = match;
      }
    }
    if (!best) return refuse;
    const project = projectTopics.indexOf(best);
    return project >= 0 ? { answer: projectReply(project, question), project } : { answer: best };
  };
}
