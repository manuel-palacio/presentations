// Scene content and timing, shared by the Remotion composition and the web player page.
// All narration and on-screen facts come from SOURCE.md (the presentation script): the owner's own games and the
// official pages listed in SOURCES. There is no recorded voice: the narration is shown as subtitles, timed by word count.
// Every text exists in English and Spanish (here: narration, chapters, dividers, page texts; the words drawn
// inside the scenes are in text.ts). Timing is shared, so both languages keep the same chapters and music.

export const FPS = 30;
export const DIVIDER = 3 * FPS; // part divider before the first scene of each part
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
  seconds: number; // including the divider, when there is one
  narration: L<string>;
  divider?: Divider;
};

export const META = {
  name: { en: "Engines and tools", es: "Motores y herramientas" },
  tagline: {
    en: "A field guide to making games: which engine, which tool, and when",
    es: "Una guía de campo para hacer juegos: qué motor, qué herramienta y cuándo",
  },
  eyebrow: { en: "Game development · a guide", es: "Desarrollo de videojuegos · una guía" },
  description: {
    en: "An animated guide to game engines (Phaser, PixiJS, three.js, Godot, Unity, Unreal and more) and asset tools (Blender, Tripo, Magnific, pixelfx, ElevenLabs, ACE-Step and more): what each is for and when to use it, made with Remotion.",
    es: "Una guía animada de motores de juego (Phaser, PixiJS, three.js, Godot, Unity, Unreal y más) y herramientas de recursos (Blender, Tripo, Magnific, pixelfx, ElevenLabs, ACE-Step y más): para qué sirve cada uno y cuándo usarlo, hecha con Remotion.",
  },
  date: "December 2026",
};

/** Official pages behind the facts (licences, prices, features); checked in December 2026. */
export const SOURCES: { name: string; url: string }[] = [
  { name: "Phaser", url: "https://phaser.io/" },
  { name: "PixiJS", url: "https://pixijs.com/" },
  { name: "three.js", url: "https://threejs.org/" },
  { name: "Godot: exporting for the web", url: "https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html" },
  { name: "Unity: plans and pricing", url: "https://unity.com/products/pricing-updates" },
  { name: "Unreal Engine: licensing", url: "https://www.unrealengine.com/en-US/license" },
  { name: "Blender", url: "https://www.blender.org/" },
  { name: "Tripo", url: "https://www.tripo3d.ai/" },
  { name: "Magnific: image upscaler", url: "https://www.magnific.com/ai/image-upscaler" },
  { name: "pixelfx", url: "https://github.com/patch-gg/pixelfx" },
  { name: "ElevenLabs: sound effects", url: "https://elevenlabs.io/docs/help-center/product/core-capabilities/sound-effects" },
  { name: "ACE-Step 1.5", url: "https://github.com/ACE-Music/ACE-Step-1.5" },
  { name: "GameMaker", url: "https://gamemaker.io/" },
  { name: "Defold", url: "https://defold.com/" },
  { name: "Construct", url: "https://www.construct.net/" },
  { name: "Babylon.js", url: "https://www.babylonjs.com/" },
  { name: "PlayCanvas", url: "https://playcanvas.com/" },
  { name: "Bevy", url: "https://bevy.org/" },
  { name: "Aseprite", url: "https://www.aseprite.org/" },
  { name: "Krita", url: "https://krita.org/" },
  { name: "Tiled", url: "https://www.mapeditor.org/" },
  { name: "LDtk", url: "https://ldtk.io/" },
  { name: "Substance 3D Painter", url: "https://www.adobe.com/products/substance3d/apps/painter.html" },
  { name: "Mixamo", url: "https://www.mixamo.com/" },
  { name: "Kenney", url: "https://kenney.nl/" },
  { name: "jsfxr", url: "https://sfxr.me/" },
  { name: "Suno", url: "https://suno.com/" },
];

/** Part I runs on the first track, part II on the second; they cross-fade at the part II divider. */
export const MUSIC = [
  {
    src: "audio/polka.m4a", title: "Pixel Peeker Polka (faster)", composer: "Kevin MacLeod (incompetech.com)", license: "CC BY 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Pixel_Peeker_Polka_-_faster.ogg",
  },
  {
    src: "audio/journey.m4a", title: "Enchanted Journey", composer: "Kevin MacLeod (incompetech.com)", license: "CC BY 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Enchanted_Journey.ogg",
  },
];

/** Words of the web page and the credits, per language. */
const UI_EN = {
  chapters: "Chapters",
  sources: "Sources",
  sourcesLead: "Prices, licences and features from the official pages, checked in December 2026; they change, so check again before you pay.",
  experience: "The examples are games made here: Brickstorm and Emmet (Phaser), Deflektor (PixiJS), Knight Lore (three.js), Sierra Roja and Nocturne of Ashes (Godot).",
  noVoice: "There is no voiceover: the narration runs as subtitles.",
  music: "Music",
  by: "by",
  licensed: "licensed under",
  footer: "Made with Remotion. Every diagram and illustration is drawn in code; no product logos are used.",
};

export const UI: L<typeof UI_EN> = {
  en: UI_EN,
  es: {
    chapters: "Capítulos",
    sources: "Fuentes",
    sourcesLead: "Precios, licencias y funciones de las páginas oficiales, consultadas en diciembre de 2026; cambian, así que compruébalas de nuevo antes de pagar.",
    experience: "Los ejemplos son juegos hechos aquí: Brickstorm y Emmet (Phaser), Deflektor (PixiJS), Knight Lore (three.js), Sierra Roja y Nocturne of Ashes (Godot).",
    noVoice: "No hay voz en off: la narración aparece como subtítulos.",
    music: "Música",
    by: "de",
    licensed: "con licencia",
    footer: "Hecho con Remotion. Todos los diagramas e ilustraciones están dibujados en código; no se usan logotipos de productos.",
  },
};

const PART1: Divider = { numeral: "I", title: { en: "The engines", es: "Los motores" } };
const PART2: Divider = { numeral: "II", title: { en: "The toolbox", es: "La caja de herramientas" } };

export const SCENES: Scene[] = [
  {
    id: "intro", chapter: { en: "Title", es: "Inicio" }, seconds: 11,
    narration: {
      en: "Phaser or Godot? Blender or Tripo? A guide to choosing the engine, and the tools, for the game in front of you.",
      es: "¿Phaser o Godot? ¿Blender o Tripo? Una guía para elegir el motor, y las herramientas, del juego que tienes delante.",
    },
  },
  {
    id: "questions", chapter: { en: "Three questions", es: "Tres preguntas" }, seconds: 23, divider: PART1,
    narration: {
      en: "Before choosing an engine, answer three questions. Where will the game run: a browser tab, a phone, a console? Is it 2D or 3D? And do you want an editor, or only code? Most of the choice follows from those answers.",
      es: "Antes de elegir un motor, responde a tres preguntas. ¿Dónde se va a jugar: en una pestaña del navegador, en un móvil, en una consola? ¿Es 2D o 3D? ¿Y quieres un editor, o solo código? Casi toda la elección sale de esas respuestas.",
    },
  },
  {
    id: "map", chapter: { en: "The map", es: "El mapa" }, seconds: 23,
    narration: {
      en: "Put the engines on a map. On the left, the light web libraries: Phaser and PixiJS for 2D, three.js for 3D. In the middle, Godot, which does both and exports to the browser. On the right, the heavy engines for native builds: Unity and Unreal.",
      es: "Pon los motores en un mapa. A la izquierda, las librerías web ligeras: Phaser y PixiJS para 2D, three.js para 3D. En el centro, Godot, que hace las dos cosas y exporta al navegador. A la derecha, los motores pesados para compilaciones nativas: Unity y Unreal.",
    },
  },
  {
    id: "phaser", chapter: { en: "Phaser", es: "Phaser" }, seconds: 26,
    narration: {
      en: "Phaser is a complete 2D game framework for the browser: scenes, sprites, physics, input, sound and tweens, written in TypeScript. Think arcade, puzzle, platform and casual games. Use it for arcade and mobile web games, like Brickstorm and Emmet. Don't use it for 3D.",
      es: "Phaser es un framework completo de juegos 2D para el navegador: escenas, sprites, física, controles, sonido y animaciones, escrito en TypeScript. Piensa en arcades, puzles, plataformas y juegos casuales. Úsalo para juegos arcade y juegos web para móvil, como Brickstorm y Emmet. No lo uses para 3D.",
    },
  },
  {
    id: "pixi", chapter: { en: "PixiJS", es: "PixiJS" }, seconds: 26,
    narration: {
      en: "PixiJS is only a renderer: very fast 2D drawing, with filters like bloom, and nothing else. Think puzzles, card games and lively interactive pages. Choose it when the game is mostly visual and its rules are simple, as in Deflektor. Physics, scenes and sound are up to you.",
      es: "PixiJS es solo un renderizador: dibujo 2D muy rápido, con filtros como el bloom, y nada más. Piensa en puzles, juegos de cartas y páginas interactivas llenas de vida. Elígelo cuando el juego es sobre todo visual y sus reglas son sencillas, como en Deflektor. La física, las escenas y el sonido corren de tu cuenta.",
    },
  },
  {
    id: "three", chapter: { en: "three.js", es: "three.js" }, seconds: 27,
    narration: {
      en: "Three.js draws 3D in a web page with WebGL. Think 3D puzzles, driving toys, isometric adventures and web experiences. It is light and flexible, but it has no editor: scenes, animation and interface are code you write yourself. Good for a small or unusual 3D game, like Knight Lore's isometric rooms.",
      es: "Three.js dibuja 3D en una página web con WebGL. Piensa en puzles 3D, juguetes de conducción, aventuras isométricas y experiencias web. Es ligero y flexible, pero no tiene editor: las escenas, la animación y la interfaz son código que escribes tú. Va bien para un juego 3D pequeño o poco habitual, como las salas isométricas de Knight Lore.",
    },
  },
  {
    id: "godot", chapter: { en: "Godot", es: "Godot" }, seconds: 34,
    narration: {
      en: "Godot is free and open source, with an editor for 2D and 3D, its own language, GDScript, and export to the web. Think 2D platformers, roguelikes, top-down RPGs and mid-sized 3D. Sierra Roja and Nocturne of Ashes run on it. In the browser it uses the Compatibility renderer, so no real-time global illumination, and C# does not export to the web. For anything bigger than an arcade game, it's the default.",
      es: "Godot es libre y de código abierto, con un editor para 2D y 3D, su propio lenguaje, GDScript, y exportación a la web. Piensa en plataformas 2D, roguelikes, RPG con vista cenital y 3D de tamaño medio. Sierra Roja y Nocturne of Ashes funcionan con él. En el navegador usa el renderizador Compatibility, así que no hay iluminación global en tiempo real, y C# no se exporta a la web. Para cualquier cosa mayor que un arcade, es la opción por defecto.",
    },
  },
  {
    id: "unity", chapter: { en: "Unity", es: "Unity" }, seconds: 31,
    narration: {
      en: "Unity is the workhorse of mobile and indie games: C#, a huge asset store, and builds for every phone and console. Think mobile games, 2D and 3D indies, and virtual reality. The Personal plan is free below two hundred thousand dollars a year in revenue and funding. Its web builds are heavy. Choose it for a commercial mobile or console game.",
      es: "Unity es el caballo de batalla de los juegos para móvil e independientes: C#, una tienda de recursos enorme y compilaciones para cualquier móvil y consola. Piensa en juegos de móvil, indies 2D y 3D, y realidad virtual. El plan Personal es gratis por debajo de doscientos mil dólares al año de ingresos y financiación. Sus versiones web pesan mucho. Elígelo para un juego comercial de móvil o de consola.",
    },
  },
  {
    id: "unreal", chapter: { en: "Unreal", es: "Unreal" }, seconds: 28,
    narration: {
      en: "Unreal has the highest visual ceiling: real-time lighting, photoreal worlds, C++ and Blueprints. Think shooters, open worlds and cinematic action. It is free until a game earns a million dollars, then the royalty is five percent. But it has no browser export. Choose it for a realistic 3D game on PC or console.",
      es: "Unreal tiene el techo visual más alto: iluminación en tiempo real, mundos fotorrealistas, C++ y Blueprints. Piensa en shooters, mundos abiertos y acción cinematográfica. Es gratis hasta que un juego ingresa un millón de dólares; a partir de ahí, la regalía es del cinco por ciento. Pero no exporta al navegador. Elígelo para un juego 3D realista en PC o consola.",
    },
  },
  {
    id: "moreengines", chapter: { en: "More engines", es: "Más motores" }, seconds: 30,
    narration: {
      en: "Six more worth knowing. GameMaker: polished 2D, free for non-commercial use, one payment to sell. Defold: free, Lua, tiny builds for web and mobile. Construct: 2D without code, in the browser. Babylon.js and PlayCanvas: 3D for the web, with more built in than three.js. Bevy: Rust and code only, still before version one.",
      es: "Seis más que conviene conocer. GameMaker: 2D muy pulido, gratis para uso no comercial, un pago único para vender. Defold: gratis, Lua, compilaciones diminutas para web y móvil. Construct: 2D sin programar, en el navegador. Babylon.js y PlayCanvas: 3D para la web, con más cosas incluidas que three.js. Bevy: Rust y solo código, todavía antes de la versión uno.",
    },
  },
  {
    id: "decide", chapter: { en: "Decide", es: "Decide" }, seconds: 25,
    narration: {
      en: "So, the short version. A 2D game for the web: Phaser. Only drawing, simple rules: PixiJS. A small 3D web scene: three.js. A bigger game, 2D or 3D, in the browser or not: Godot. Mobile and consoles, for money: Unity. Photorealism: Unreal.",
      es: "Así que, en resumen. Un juego 2D para la web: Phaser. Solo dibujo y reglas sencillas: PixiJS. Una escena 3D pequeña en la web: three.js. Un juego mayor, 2D o 3D, en el navegador o no: Godot. Móvil y consolas, para vender: Unity. Fotorrealismo: Unreal.",
    },
  },
  {
    id: "pipeline", chapter: { en: "The pipeline", es: "La cadena" }, seconds: 22, divider: PART2,
    narration: {
      en: "An engine runs the game, but someone has to make what goes inside it. Every asset follows a pipeline: shape, surface, motion, effects, sound and music. Each tool fits one or two steps.",
      es: "Un motor hace funcionar el juego, pero alguien tiene que crear lo que va dentro. Cada recurso sigue una cadena: forma, superficie, movimiento, efectos, sonido y música. Cada herramienta encaja en uno o dos pasos.",
    },
  },
  {
    id: "blender", chapter: { en: "Blender", es: "Blender" }, seconds: 25,
    narration: {
      en: "Blender is the hub of 3D: modelling, textures, rigging, animation and light baking, all free. It also runs headless with Python, so Nocturne's arches, vaults and characters are built by script. Everything 3D passes through it, even what other tools make.",
      es: "Blender es el centro del 3D: modelado, texturas, rigging, animación y horneado de luz, todo gratis. Además funciona sin interfaz con Python, así que los arcos, las bóvedas y los personajes de Nocturne se construyen por script. Todo el 3D pasa por él, incluso lo que hacen otras herramientas.",
    },
  },
  {
    id: "tripo", chapter: { en: "Tripo", es: "Tripo" }, seconds: 26,
    narration: {
      en: "Tripo turns a text prompt or an image into a textured 3D model, and can rig and animate it. Use it for props and quick drafts, then clean the mesh in Blender. Commercial use needs a paid plan. Watch the style: generated models rarely match a hand-made look.",
      es: "Tripo convierte un texto o una imagen en un modelo 3D con texturas, y puede ponerle esqueleto y animarlo. Úsalo para objetos y bocetos rápidos, y luego limpia la malla en Blender. El uso comercial requiere un plan de pago. Cuidado con el estilo: los modelos generados rara vez casan con un aspecto hecho a mano.",
    },
  },
  {
    id: "magnific", chapter: { en: "Magnific", es: "Magnific" }, seconds: 22,
    narration: {
      en: "Magnific is an AI upscaler: it enlarges an image up to sixteen times and invents plausible detail, with sliders for creativity and resemblance. Use it for concept art, key art and textures. Not for pixel art: it would smooth the pixels away. It's paid.",
      es: "Magnific es un ampliador con IA: agranda una imagen hasta dieciséis veces e inventa detalle verosímil, con controles de creatividad y parecido. Úsalo para arte conceptual, ilustraciones de portada y texturas. No para pixel art: suavizaría los píxeles hasta borrarlos. Es de pago.",
    },
  },
  {
    id: "pixelfx", chapter: { en: "pixelfx", es: "pixelfx" }, seconds: 24,
    narration: {
      en: "Pixelfx is a library of two hundred and forty-four code-driven pixel-art effects: fire, explosions, magic, weather and pickups. Free, under the MIT licence. In a browser game, draw them into a small canvas scaled up sharply, as in Emmet. For Godot, export sprite sheets.",
      es: "Pixelfx es una librería de doscientos cuarenta y cuatro efectos de pixel art hechos con código: fuego, explosiones, magia, clima y objetos que se recogen. Gratis, con licencia MIT. En un juego de navegador, dibújalos en un lienzo pequeño ampliado sin suavizar, como en Emmet. Para Godot, exporta hojas de sprites.",
    },
  },
  {
    id: "elevenlabs", chapter: { en: "ElevenLabs", es: "ElevenLabs" }, seconds: 23,
    narration: {
      en: "ElevenLabs generates sound effects and voices from a text prompt. Start with free CC0 recordings, from Kenney or Freesound, and use ElevenLabs where no recording fits: that is the plan for Nocturne. Commercial use needs a paid plan. Keep the prompt in the credits.",
      es: "ElevenLabs genera efectos de sonido y voces a partir de un texto. Empieza por grabaciones CC0 gratuitas, de Kenney o Freesound, y usa ElevenLabs donde ninguna grabación encaje: es el plan para Nocturne. El uso comercial requiere un plan de pago. Guarda el texto en los créditos.",
    },
  },
  {
    id: "acestep", chapter: { en: "ACE-Step", es: "ACE-Step" }, seconds: 26,
    narration: {
      en: "ACE-Step makes music on your own computer, for free: a theme, a level loop, a victory sting, in a named style, tempo and key. About two and a half minutes for a sixty-second take. Make two or three takes and choose by ear. It's for music, not for sound effects or speech.",
      es: "ACE-Step hace música en tu propio ordenador, gratis: un tema, un bucle de nivel, una ráfaga de victoria, con un estilo, un tempo y una tonalidad concretos. Unos dos minutos y medio por cada toma de sesenta segundos. Haz dos o tres tomas y elige de oído. Es para música, no para efectos de sonido ni voces.",
    },
  },
  {
    id: "moretools", chapter: { en: "More tools", es: "Más herramientas" }, seconds: 32,
    narration: {
      en: "And the everyday tools. Aseprite for pixel art and sprite animation, Krita for painting. Tiled or LDtk to lay out levels. Substance Painter to paint 3D textures. Mixamo: free rigs and animations for humanoid characters. Kenney: thousands of free CC0 assets. Sfxr for retro sound effects in seconds. Suno: music in the cloud, with vocals, paid for commercial use.",
      es: "Y las herramientas de cada día. Aseprite para pixel art y animación de sprites, Krita para pintar. Tiled o LDtk para montar niveles. Substance Painter para pintar texturas 3D. Mixamo: esqueletos y animaciones gratis para personajes humanoides. Kenney: miles de recursos CC0 gratuitos. Sfxr para efectos de sonido retro en segundos. Suno: música en la nube, con voz, de pago para uso comercial.",
    },
  },
  {
    id: "recipes", chapter: { en: "Three recipes", es: "Tres recetas" }, seconds: 27,
    narration: {
      en: "Three recipes. A 2D web arcade: Phaser, pixelfx, CC0 sounds and ACE-Step music. A 3D browser game: Godot and Blender, Tripo for drafts, ElevenLabs where recordings fall short, and ACE-Step. A commercial console game: Unity or Unreal, with the same toolbox.",
      es: "Tres recetas. Un arcade 2D para la web: Phaser, pixelfx, sonidos CC0 y música de ACE-Step. Un juego 3D para el navegador: Godot y Blender, Tripo para bocetos, ElevenLabs donde las grabaciones no llegan, y ACE-Step. Un juego comercial de consola: Unity o Unreal, con la misma caja de herramientas.",
    },
  },
  {
    id: "finale", chapter: { en: "The rule", es: "La regla" }, seconds: 16,
    narration: {
      en: "Free first, local next, paid where it makes a real difference. And choose the engine for the game you are making, not the one you dream of.",
      es: "Primero lo gratuito, luego lo local, y lo de pago donde marque una diferencia real. Y elige el motor para el juego que estás haciendo, no para el que sueñas.",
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
  en: /^(and|but|while|which|who|or|so)$/i,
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
