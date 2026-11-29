// The words drawn inside the scenes (scenes.tsx), per language, from SOURCE.md. `cues` are phrases of that
// language's narration (slides.ts): a visual appears when its phrase is reached in the subtitles.
// Layout (positions, colours) stays in scenes.tsx.
import type { L } from "./slides";

const EN = {
  intro: { title: "The Human Sanctuary", sub: "Abduction, uncertainty and AI", by: "Ideas by Javier G. Recuenco" },
  shift: {
    eyebrow: "The shift", title: "What has a precedent, machines do",
    tasks: ["Summarise", "Analyse", "Calculate", "Find patterns", "The standard answer"], automated: "automated",
    question: "What is left?", cues: { tasks: "summarising", question: "the real question" },
  },
  reasoning: {
    eyebrow: "Charles S. Peirce · three kinds of inference",
    cards: [
      { name: "Deduction", line: "rule → case", note: "certain, but adds nothing new" },
      { name: "Induction", line: "cases → rule", note: "statistics and machine learning" },
      { name: "Abduction", line: "surprise → hypothesis", note: "before the data can prove it" },
    ],
    cues: ["Deduction goes", "Induction goes", "abduction starts"],
  },
  abduction: {
    steps: ["Surprising fact", "Hypothesis", "Test"], unknown: "?", hypothesis: "H",
    quote: "Abductive processes: the future human sanctuary", attribution: "after Javier G. Recuenco",
    cues: { anomaly: "doesn't add up", hypothesis: "invent a hypothesis", test: "to the test", quote: "That is why" },
  },
  data: {
    complete: "Complete data", completeSub: "deciding = calculating", incomplete: "Incomplete data", incompleteSub: "deciding = betting",
    steps: ["Fill the gaps with a hypothesis", "Decide before you are certain", "Correct course with new signals"],
    skin: "Skin in the game",
    cues: { complete: "With complete data", incomplete: "there is no correct", steps: ["fill the gaps", "decide before", "correct course"], skin: "Betting on" },
  },
  uncertainty: {
    eyebrow: "The brain and uncertainty", axis: "Chance of a shock", stress: "Stress", peak: "≈ 50 %: most stress",
    certain: "certain", none: "none",
    note: "Shape after de Berker et al., Nature Communications 2016 (illustrative)",
    skills: ["Don't freeze", "No false certainty", "Don't decide out of anxiety"], skill: "Resilience to uncertainty",
    cues: { curve: "In one experiment", skills: "not freezing", skill: "Resilience to uncertainty" },
  },
  curve: {
    eyebrow: "Education", school: "Designed for the centre", schoolItems: ["The right answer", "The closed syllabus", "One-solution exams"],
    ai: "AI", aiSub: "the average, competent answer", human: "human value", tails: "Value moves to the tails",
    cues: { school: "the right answer", ai: "But AI is", tails: "Value moves" },
  },
  questions: {
    eyebrow: "Open questions",
    items: ["Good hypotheses need solid knowledge", "Not everyone will live in the tails", "Real abduction, or sophisticated induction?"],
    cues: ["solid knowledge", "Not everyone", "today's models"],
  },
  finale: {
    from: "“I don't fully know”", to: "“We go this way, and I answer for it”", line: "Still ours",
    cues: { to: "we go this way", line: "is still ours" },
  },
  outro: {
    basedOn: "Based on ideas by", where: "threads collected on Turrero", note: "An interpretation, not a text by the author",
    music: "Music", voice: "Voice: Google Cloud Text-to-Speech", made: "Made with Remotion · everything drawn in code",
  },
};

const ES: typeof EN = {
  intro: { title: "El santuario humano", sub: "Abducción, incertidumbre e IA", by: "Ideas de Javier G. Recuenco" },
  shift: {
    eyebrow: "El cambio", title: "Lo que tiene precedentes, lo hacen las máquinas",
    tasks: ["Resumir", "Analizar", "Calcular", "Encontrar patrones", "La respuesta estándar"], automated: "automatizado",
    question: "¿Qué queda?", cues: { tasks: "resumir", question: "la verdadera pregunta" },
  },
  reasoning: {
    eyebrow: "Charles S. Peirce · tres tipos de inferencia",
    cards: [
      { name: "Deducción", line: "regla → caso", note: "segura, pero no aporta nada nuevo" },
      { name: "Inducción", line: "casos → regla", note: "estadística y aprendizaje automático" },
      { name: "Abducción", line: "sorpresa → hipótesis", note: "antes de que los datos la demuestren" },
    ],
    cues: ["La deducción", "La inducción", "la abducción parte"],
  },
  abduction: {
    steps: ["Hecho sorprendente", "Hipótesis", "Prueba"], unknown: "?", hypothesis: "H",
    quote: "Los procesos abductivos: el futuro santuario humano", attribution: "según Javier G. Recuenco",
    cues: { anomaly: "no encaja", hypothesis: "inventar una hipótesis", test: "ponerla a prueba", quote: "Por eso Recuenco" },
  },
  data: {
    complete: "Datos completos", completeSub: "decidir = calcular", incomplete: "Datos incompletos", incompleteSub: "decidir = apostar",
    steps: ["Llenar los huecos con una hipótesis", "Decidir antes de tener certeza", "Corregir el rumbo con señales nuevas"],
    skin: "Skin in the game",
    cues: { complete: "Con datos completos", incomplete: "no hay una respuesta", steps: ["Llenas los huecos", "Decides antes", "corriges el rumbo"], skin: "Apostar por" },
  },
  uncertainty: {
    eyebrow: "El cerebro y la incertidumbre", axis: "Probabilidad de descarga", stress: "Estrés", peak: "≈ 50 %: máximo estrés",
    certain: "segura", none: "ninguna",
    note: "Forma según de Berker et al., Nature Communications 2016 (ilustrativa)",
    skills: ["No bloquearse", "Sin certezas falsas", "No decidir por ansiedad"], skill: "Resiliencia a la incertidumbre",
    cues: { curve: "En un experimento", skills: "no bloquearse", skill: "La resiliencia" },
  },
  curve: {
    eyebrow: "La educación", school: "Diseñada para el centro", schoolItems: ["La respuesta correcta", "El temario cerrado", "Exámenes de solución única"],
    ai: "IA", aiSub: "la respuesta media y competente", human: "valor humano", tails: "El valor se desplaza a las colas",
    cues: { school: "la respuesta correcta", ai: "Pero la IA", tails: "El valor se" },
  },
  questions: {
    eyebrow: "Preguntas abiertas",
    items: ["Las buenas hipótesis exigen conocimiento sólido", "No todo el mundo vivirá en las colas", "¿Abducción de verdad, o inducción sofisticada?"],
    cues: ["conocimiento sólido", "No todo", "los modelos actuales"],
  },
  finale: {
    from: "«No lo sé del todo»", to: "«Vamos por aquí, y respondo yo»", line: "Sigue siendo nuestro",
    cues: { to: "vamos por", line: "sigue siendo" },
  },
  outro: {
    basedOn: "Basado en ideas de", where: "hilos recopilados en Turrero", note: "Una interpretación, no un texto del autor",
    music: "Música", voice: "Voz: Google Cloud Text-to-Speech", made: "Hecho con Remotion · todo dibujado en código",
  },
};

export const TEXT: L<typeof EN> = { en: EN, es: ES };
