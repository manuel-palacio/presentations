// Scene content and timing, shared by the Remotion composition and the web player page.
// All on-screen text and narration come from SOURCE.md (the presentation script).
// There is no recorded voice: the narration is shown as subtitles, timed by word count.
// Every text exists in English and Spanish (here: narration, chapters, dividers, page texts; the words drawn
// inside the scenes are in text.ts). Timing is shared, so both languages keep the same chapters and music.

export const FPS = 30;
export const DIVIDER = 3 * FPS; // section divider before each theme
export const FADE = 18; // frames of fade at the start and end of every scene

export type Lang = "en" | "es";
export const LANGS: Lang[] = ["en", "es"];
export type L<T> = Record<Lang, T>;
/** A text: the same in both languages, or one per language. */
export type Text = string | L<string>;
export const tr = (text: Text, lang: Lang): string => (typeof text === "string" ? text : text[lang]);

export type Divider = { numeral: string; title: L<string> };

export type Scene = {
  id: string;
  chapter: L<string>;
  seconds: number;
  narration: L<string>;
  divider?: Divider;
};

export const META = {
  name: { en: "The Human Sanctuary", es: "El santuario humano" },
  author: "Javier G. Recuenco",
  tagline: {
    en: "Abduction, uncertainty and AI: deciding when the data runs out",
    es: "Abducción, incertidumbre e IA: decidir cuando faltan datos",
  },
  eyebrow: { en: "Ideas by Javier G. Recuenco", es: "Ideas de Javier G. Recuenco" },
  description: {
    en: "An animated presentation on abduction, deciding with incomplete data, uncertainty and education in the age of AI, after ideas by Javier G. Recuenco. Made with Remotion.",
    es: "Una presentación animada sobre la abducción, decidir con datos incompletos, la incertidumbre y la educación en la era de la IA, a partir de ideas de Javier G. Recuenco. Hecha con Remotion.",
  },
  source: {
    title: "Turrero",
    url: "https://turrero.vercel.app/",
    x: "https://x.com/Recuenco",
  },
  study: "de Berker et al., “Computations of uncertainty mediate acute stress responses in humans”, Nature Communications 7, 10996 (2016)",
};

export const MUSIC = {
  src: "audio/gymnopedie.m4a",
  title: { en: "Gymnopédie No. 1 (Lent et douloureux)", es: "Gymnopédie n.º 1 (Lent et douloureux)" },
  composer: "Erik Satie (1866–1925)",
  performer: "Robin Alciatore (Musopen)",
  arrangement: { en: "for solo piano", es: "para piano solo" },
  license: { en: "Public domain", es: "Dominio público" },
  page: "https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg",
} satisfies Record<string, Text>;

/** Words of the web page and the credits, per language. */
const UI_EN = {
  chapters: "Chapters",
  readThreads: "Read his threads on Turrero",
  followX: "@Recuenco on X",
  source: "Source",
  sourceText:
    "Based on ideas by Javier G. Recuenco (abductive processes as the future human sanctuary, deciding with incomplete data, resilience to uncertainty, an education system designed for the centre of the curve), with his threads collected on",
  interpretation: "This is an interpretation and explanation of those ideas, not a text written or reviewed by the author.",
  studyPrefix: "The stress experiment:",
  noVoice: "There is no voiceover: the narration runs as subtitles.",
  music: "Music",
  by: "by",
  performedBy: "performed by",
  footer: "Made with Remotion. Everything is drawn in code.",
};

export const UI: L<typeof UI_EN> = {
  en: UI_EN,
  es: {
    chapters: "Capítulos",
    readThreads: "Leer sus hilos en Turrero",
    followX: "@Recuenco en X",
    source: "Fuente",
    sourceText:
      "Basado en ideas de Javier G. Recuenco (los procesos abductivos como futuro santuario humano, decidir con datos incompletos, la resiliencia a la incertidumbre, un sistema educativo diseñado para el centro de la curva), con sus hilos recopilados en",
    interpretation: "Es una interpretación y explicación de esas ideas, no un texto escrito ni revisado por el autor.",
    studyPrefix: "El experimento sobre el estrés:",
    noVoice: "No hay voz en off: la narración aparece como subtítulos.",
    music: "Música",
    by: "de",
    performedBy: "interpretada por",
    footer: "Hecho con Remotion. Todo está dibujado en código.",
  },
};

export const SCENES: Scene[] = [
  {
    id: "intro", chapter: { en: "Title", es: "Inicio" }, seconds: 12,
    narration: {
      en: "When machines can calculate almost anything, what is left for us? Javier G. Recuenco has an answer: abduction.",
      es: "Cuando las máquinas pueden calcular casi todo, ¿qué nos queda a nosotros? Javier G. Recuenco tiene una respuesta: la abducción.",
    },
  },
  {
    id: "shift", chapter: { en: "The shift", es: "El cambio" }, seconds: 32,
    narration: {
      en: "Artificial intelligence is extraordinary at anything with a precedent: summarising, analysing, calculating, finding patterns, producing a competent answer in seconds. If a task can be specified and has an answer to compute, sooner or later a machine will do it better, faster and cheaper. So the real question is not what AI can do. It is what is left once it does it.",
      es: "La inteligencia artificial es extraordinaria en todo lo que tiene precedentes: resumir, analizar, calcular, encontrar patrones, dar una respuesta competente en segundos. Si una tarea se puede especificar y tiene una respuesta que calcular, tarde o temprano una máquina la hará mejor, más rápido y más barato. Así que la verdadera pregunta no es qué puede hacer la IA. Es qué queda cuando ya lo hace.",
    },
  },
  {
    id: "reasoning", chapter: { en: "Three inferences", es: "Tres inferencias" }, seconds: 38,
    narration: {
      en: "The philosopher Charles Sanders Peirce described three kinds of inference. Deduction goes from the rule to the case: if A, then B; A, therefore B. It is certain, but it adds nothing new. Induction goes from many cases to the rule: it is how statistics and machine learning work. And abduction starts from a surprising fact and proposes the most plausible explanation, before there is enough data to prove it.",
      es: "El filósofo Charles Sanders Peirce describió tres tipos de inferencia. La deducción va de la regla al caso: si A, entonces B; se da A, luego B. Es segura, pero no aporta nada nuevo. La inducción va de muchos casos a la regla: así funcionan la estadística y el aprendizaje automático. Y la abducción parte de un hecho sorprendente y propone la explicación más plausible, antes de que haya datos suficientes para demostrarla.",
    },
  },
  {
    id: "theme1", chapter: { en: "I · Abduction", es: "I · La abducción" }, seconds: 42,
    divider: { numeral: "I", title: { en: "Abduction", es: "La abducción" } },
    narration: {
      en: "Abduction is what a detective does at a crime scene, or a doctor facing a case that fits no textbook. Something doesn't add up. There is no pattern to extract, because nobody has seen this before. You have to invent a hypothesis, bet on it and put it to the test. For Peirce it was the only kind of reasoning that brings genuinely new ideas into the world. That is why Recuenco sees abductive processes as the future human sanctuary.",
      es: "La abducción es lo que hace un detective en la escena de un crimen, o un médico ante un caso que no sale en ningún manual. Algo no encaja. No hay patrón que extraer, porque nadie ha visto esto antes. Hay que inventar una hipótesis, apostar por ella y ponerla a prueba. Para Peirce era el único tipo de razonamiento que introduce ideas realmente nuevas en el mundo. Por eso Recuenco ve los procesos abductivos como el futuro santuario humano.",
    },
  },
  {
    id: "theme2", chapter: { en: "II · Incomplete data", es: "II · Datos incompletos" }, seconds: 48,
    divider: { numeral: "II", title: { en: "Deciding with incomplete data", es: "Decidir con datos incompletos" } },
    narration: {
      en: "In practice, abduction means deciding with incomplete data. With complete data, deciding is almost arithmetic: optimise, deduce, pick the best option, and a machine does that better than anyone. With incomplete data there is no correct answer to compute. You fill the gaps with a hypothesis. You decide before you are certain, because waiting for every data point is also a decision. And you correct course as new signals arrive. A model can estimate probabilities. Betting on one of them, and answering for it, is a human act: skin in the game.",
      es: "En la práctica, la abducción significa decidir con datos incompletos. Con datos completos, decidir es casi aritmética: optimizar, deducir, elegir la mejor opción, y eso una máquina lo hace mejor que nadie. Con datos incompletos no hay una respuesta correcta que calcular. Llenas los huecos con una hipótesis. Decides antes de tener certeza, porque esperar a tener todos los datos también es una decisión. Y corriges el rumbo a medida que llegan señales nuevas. Un modelo puede estimar probabilidades. Apostar por una de ellas, y responder por ella, es un acto humano: jugarse algo, el famoso skin in the game.",
    },
  },
  {
    id: "theme3", chapter: { en: "III · Uncertainty", es: "III · La incertidumbre" }, seconds: 46,
    divider: { numeral: "III", title: { en: "Resilience to uncertainty", es: "Resiliencia a la incertidumbre" } },
    narration: {
      en: "The catch is that the brain treats uncertainty as a threat. Not knowing what will happen raises cortisol, often more than knowing that something bad is coming. In one experiment, people were most stressed when the chance of an electric shock was close to fifty percent, not when it was certain. So, if human value lies in deciding without certainty, the key skill is to tolerate that state: not freezing, not grasping at false certainty, not deciding badly out of anxiety. Resilience to uncertainty becomes a professional skill.",
      es: "El problema es que el cerebro trata la incertidumbre como una amenaza. No saber qué va a pasar eleva el cortisol, a menudo más que saber que viene algo malo. En un experimento, la gente se estresaba más cuando la probabilidad de recibir una descarga eléctrica rondaba el cincuenta por ciento, no cuando era segura. Así que, si el valor humano está en decidir sin certeza, la capacidad clave es tolerar ese estado: no bloquearse, no aferrarse a certezas falsas, no decidir mal por ansiedad. La resiliencia a la incertidumbre se convierte en una competencia profesional.",
    },
  },
  {
    id: "theme4", chapter: { en: "IV · The centre of the curve", es: "IV · El centro de la curva" }, seconds: 50,
    divider: { numeral: "IV", title: { en: "The centre of the curve", es: "El centro de la curva" } },
    narration: {
      en: "The education system was designed for the centre of the curve: to turn out standard profiles who carry out known procedures reliably. It rewards the right answer, the closed syllabus and the exam with a single solution. In other words, it trains the opposite of abduction: it removes uncertainty instead of teaching people to handle it. But AI is now the centre of the curve: the average, competent answer, instantly and almost for free. Educating people to be that means preparing them to compete with something that will always win. Value moves to the tails.",
      es: "El sistema educativo se diseñó para el centro de la curva: para producir perfiles estándar que ejecutan procedimientos conocidos de forma fiable. Premia la respuesta correcta, el temario cerrado y el examen con solución única. Es decir, entrena lo contrario de la abducción: elimina la incertidumbre en lugar de enseñar a gestionarla. Pero la IA es ahora el centro de la curva: la respuesta media y competente, al instante y casi gratis. Educar a la gente para ser eso es prepararla para competir con algo que siempre ganará. El valor se desplaza a las colas.",
    },
  },
  {
    id: "questions", chapter: { en: "Open questions", es: "Preguntas abiertas" }, seconds: 28,
    narration: {
      en: "The thesis leaves questions worth arguing about. To form good hypotheses you need solid knowledge, and that still takes centre-of-the-curve learning. Not everyone will live in the tails. And today's models already propose plausible hypotheses: is that real abduction, or very sophisticated induction imitating it?",
      es: "La tesis deja preguntas que merece la pena discutir. Para formular buenas hipótesis hace falta conocimiento sólido, y eso sigue exigiendo aprendizaje del centro de la curva. No todo el mundo vivirá en las colas. Y los modelos actuales ya proponen hipótesis plausibles: ¿es abducción de verdad, o una inducción muy sofisticada que la imita?",
    },
  },
  {
    id: "finale", chapter: { en: "The leap", es: "El salto" }, seconds: 24,
    narration: {
      en: "Machines can give us options and probabilities. But the leap from “I don't fully know” to “we go this way, and I answer for it” is still ours. Learning to make that leap calmly may be the most important thing we can teach.",
      es: "Las máquinas pueden darnos opciones y probabilidades. Pero el salto de «no lo sé del todo» a «vamos por aquí, y respondo yo» sigue siendo nuestro. Aprender a darlo con calma quizá sea lo más importante que podemos enseñar.",
    },
  },
  { id: "outro", chapter: { en: "Credits", es: "Créditos" }, seconds: 10, narration: { en: "", es: "" } },
];

export const sceneFrames = (scene: Scene) => Math.round(scene.seconds * FPS);
/** Frames before the scene's own content starts (the section divider, if any). */
export const sceneLead = (scene: Scene) => (scene.divider ? DIVIDER : 0);
export const contentFrames = (scene: Scene) => sceneFrames(scene) - sceneLead(scene);

/** First frame of each scene. */
export const sceneStarts = (): number[] => {
  const starts: number[] = [];
  let frame = 0;
  for (const scene of SCENES) {
    starts.push(frame);
    frame += sceneFrames(scene);
  }
  return starts;
};

export const TOTAL_FRAMES = SCENES.reduce((sum, s) => sum + sceneFrames(s), 0);
export const sceneById = (id: string) => SCENES.find((s) => s.id === id)!;

// ---- Subtitles -------------------------------------------------------------------------------------------

/** Most words in one subtitle (Spanish needs more, shorter words for the same line). */
export const MAX_WORDS: L<number> = { en: 16, es: 18 };
const SUB_START = 12; // frames after the content starts
const SUB_END = 24; // frames of silence left at the end of the scene

const words = (text: string) => text.split(/\s+/).filter(Boolean);

/** Words before which a too-long subtitle may be cut, per language. */
const CONJUNCTIONS: L<RegExp> = {
  en: /^(and|but|while|which|who|or|so|because)$/i,
  es: /^(y|pero|mientras|aunque|o|porque|donde|así)$/i,
};

/** Splits a long sentence at commas, colons and semicolons, then packs the pieces greedily. */
const splitLong = (sentence: string, lang: Lang): string[] => {
  const pieces = sentence.split(/(?<=[,:;])\s+/);
  const out: string[] = [];
  let current = "";
  for (const piece of pieces) {
    const joined = current ? `${current} ${piece}` : piece;
    if (current && words(joined).length > MAX_WORDS[lang]) {
      out.push(current);
      current = piece;
    } else current = joined;
  }
  if (current) out.push(current);
  return out.flatMap((chunk) => splitAtConjunction(chunk, lang));
};

/** A piece that is still too long is cut before the conjunction nearest its middle (or at the middle). */
const splitAtConjunction = (chunk: string, lang: Lang): string[] => {
  const w = words(chunk);
  if (w.length <= MAX_WORDS[lang]) return [chunk];
  const middle = w.length / 2;
  let cut = Math.round(middle);
  let best = Infinity;
  w.forEach((word, i) => {
    if (i > 2 && i < w.length - 2 && CONJUNCTIONS[lang].test(word) && Math.abs(i - middle) < best) {
      best = Math.abs(i - middle);
      cut = i;
    }
  });
  return [...splitAtConjunction(w.slice(0, cut).join(" "), lang), ...splitAtConjunction(w.slice(cut).join(" "), lang)];
};

/** Narration split into subtitle chunks: whole sentences, or phrases of at most MAX_WORDS words. */
export const chunkNarration = (narration: string, lang: Lang): string[] =>
  narration
    .split(/(?<=[.?!])\s+/)
    .filter(Boolean)
    .flatMap((sentence) => (words(sentence).length > MAX_WORDS[lang] ? splitLong(sentence, lang) : [sentence]));

export type Subtitle = { text: string; from: number; to: number };

/** Reading weight of a chunk: its words plus a fixed overhead, so short lines don't flash by. */
const weight = (text: string) => words(text).length + 2.5;

/** Subtitle chunks with start/end frames relative to the scene's content (after the divider). */
export const subtitles = (scene: Scene, lang: Lang): Subtitle[] => {
  const chunks = chunkNarration(scene.narration[lang], lang);
  const total = chunks.reduce((n, c) => n + weight(c), 0);
  const span = contentFrames(scene) - SUB_START - SUB_END;
  let at = SUB_START;
  return chunks.map((text) => {
    const length = (weight(text) / total) * span;
    const sub = { text, from: Math.round(at), to: Math.round(at + length) };
    at += length;
    return sub;
  });
};

/** Frame (relative to the scene's content) at which `phrase` is reached in the narration's subtitles in `lang`. */
export const cue = (scene: Scene, phrase: string, lang: Lang): number => {
  const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, "");
  const target = words(phrase).map(clean);
  for (const sub of subtitles(scene, lang)) {
    const w = words(sub.text).map(clean);
    const index = w.findIndex((_, i) => target.every((t, j) => w[i + j] === t));
    if (index >= 0) return Math.round(sub.from + (index / w.length) * (sub.to - sub.from));
  }
  throw new Error(`cue "${phrase}" not found in ${scene.id} (${lang})`);
};
