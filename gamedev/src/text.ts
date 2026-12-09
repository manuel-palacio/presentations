// The words drawn inside the scenes (scenes.tsx), per language, from SOURCE.md. `cue` fields are phrases of
// that language's narration (slides.ts): a visual appears when its phrase is reached in the subtitles.
// Layout (positions, colours, emblems) stays in scenes.tsx.
import type { L } from "./slides";

/** One line of a profile card: what to use it for, what to avoid, or how to use it. */
export type Row = { kind: "use" | "skip" | "how"; text: string; cue: string };
/** An engine or tool: name, facts as chips, the rows, and where it was used here. */
export type Profile = {
  eyebrow: string; name: string; line: string; chips: string[]; rows: Row[]; games?: { label: string; text: string; cue: string };
  /** The kinds of game it suits, and well-known games made with it (only where that is documented). */
  good?: { text: string; examples?: string; cue: string };
};

const EN = {
  part: "Part",
  usedIn: "Used in",
  goodFor: "Good for",
  eg: "e.g.",
  intro: { title: "Engines and tools", subtitle: "Which engine, which tool, and when" },
  questions: {
    eyebrow: "Before choosing", title: "Three questions",
    cards: [
      { q: "Where does it run?", a: "browser · phone · console" },
      { q: "2D or 3D?", a: "flat sprites, or a world with depth" },
      { q: "Editor or code?", a: "a visual editor, or only code" },
    ],
    footer: "Most of the choice follows from the answers",
    cues: { cards: ["Where will", "Is it 2D", "And do you want"], footer: "Most of" },
  },
  map: {
    eyebrow: "The landscape", title: "Engines on a map", web: "Browser", native: "Native", flat: "2D", deep: "3D",
    light: "light web libraries", heavy: "heavy native engines", both: "both, and the web",
    cues: { two: "Phaser and PixiJS", three: "three.js for", godot: "In the middle", heavy: "On the right" },
  },
  phaser: {
    eyebrow: "2D · browser", name: "Phaser", line: "A complete 2D game framework", chips: ["2D", "Web", "MIT · free", "TypeScript"],
    good: { text: "Arcade, puzzle, platform and casual games", examples: "Vampire Survivors (first versions)", cue: "Think arcade" },
    rows: [
      { kind: "use", text: "Arcade and mobile web games", cue: "Use it for" },
      { kind: "skip", text: "Anything in 3D", cue: "Don't use" },
    ],
    games: { label: "Used in", text: "Brickstorm · Emmet", cue: "Brickstorm" },
  } as Profile,
  pixi: {
    eyebrow: "2D · browser", name: "PixiJS", line: "Only a renderer, and a very fast one", chips: ["2D", "Web", "MIT · free", "TypeScript"],
    good: { text: "Puzzles, card games, interactive pages", cue: "Think puzzles" },
    rows: [
      { kind: "use", text: "Visual games with simple rules", cue: "Choose it when" },
      { kind: "skip", text: "Physics, scenes and sound: yours to build", cue: "Physics, scenes" },
    ],
    games: { label: "Used in", text: "Deflektor", cue: "Deflektor" },
  } as Profile,
  three: {
    eyebrow: "3D · browser", name: "three.js", line: "3D in a web page, with WebGL", chips: ["3D", "Web", "MIT · free", "JavaScript"],
    good: { text: "3D puzzles, driving toys, isometric adventures, web experiences", cue: "Think 3D" },
    rows: [
      { kind: "skip", text: "No editor: scenes, animation and UI in code", cue: "no editor" },
      { kind: "use", text: "Small or unusual 3D games", cue: "Good for" },
    ],
    games: { label: "Used in", text: "Knight Lore", cue: "Knight Lore's" },
  } as Profile,
  godot: {
    eyebrow: "2D + 3D · web and native", name: "Godot", line: "Free, open source, with an editor", chips: ["2D + 3D", "Web · native", "MIT · free", "GDScript"],
    good: { text: "2D platformers, roguelikes, top-down RPGs, mid-sized 3D", examples: "Brotato · Dome Keeper · Cassette Beasts", cue: "Think 2D" },
    rows: [
      { kind: "skip", text: "Web: Compatibility renderer, no real-time GI", cue: "Compatibility renderer" },
      { kind: "skip", text: "C# does not export to the web", cue: "C# does not" },
      { kind: "use", text: "The default for anything bigger than an arcade", cue: "For anything bigger" },
    ],
    games: { label: "Used in", text: "Sierra Roja · Nocturne of Ashes", cue: "Sierra Roja" },
  } as Profile,
  unity: {
    eyebrow: "2D + 3D · native", name: "Unity", line: "The workhorse of mobile and indie", chips: ["2D + 3D", "Phones · consoles", "Free < $200k / year", "C#"],
    good: { text: "Mobile, 2D and 3D indies, virtual reality", examples: "Hollow Knight · Cuphead · Among Us", cue: "Think mobile" },
    rows: [
      { kind: "how", text: "A huge asset store", cue: "a huge asset" },
      { kind: "skip", text: "Heavy web builds", cue: "web builds" },
      { kind: "use", text: "Commercial mobile or console games", cue: "Choose it for" },
    ],
  } as Profile,
  unreal: {
    eyebrow: "3D · native", name: "Unreal", line: "The highest visual ceiling", chips: ["3D", "PC · consoles", "5 % over $1M", "C++ · Blueprints"],
    good: { text: "Shooters, open worlds, cinematic action", examples: "Fortnite · Black Myth: Wukong", cue: "Think shooters" },
    rows: [
      { kind: "how", text: "Real-time lighting, photoreal worlds", cue: "real-time lighting" },
      { kind: "skip", text: "No browser export", cue: "no browser export" },
      { kind: "use", text: "Realistic 3D on PC or console", cue: "Choose it for" },
    ],
  } as Profile,
  moreengines: {
    eyebrow: "Also worth knowing", title: "Six more engines",
    cards: [
      { name: "GameMaker", tag: "2D · desktop, mobile, console", line: "Polished 2D; free non-commercial, one payment to sell", cue: "GameMaker", good: "Good for 2D pixel indies, platformers · e.g. Undertale, Pizza Tower" },
      { name: "Defold", tag: "2D · web and mobile", line: "Free, Lua, tiny builds", cue: "Defold", good: "Good for casual mobile and web games" },
      { name: "Construct", tag: "2D · editor in the browser", line: "Games without code, on a subscription", cue: "Construct", good: "Good for game jams, hyper-casual, teaching" },
      { name: "Babylon.js", tag: "3D · web", line: "Physics, inspector and tools built in", cue: "Babylon.js", good: "Good for 3D web games, product viewers" },
      { name: "PlayCanvas", tag: "3D · web", line: "A shared online editor; the engine is MIT", cue: "PlayCanvas", good: "Good for 3D web games, playable ads" },
      { name: "Bevy", tag: "2D + 3D · Rust", line: "Code only, no finished editor, pre-1.0", cue: "Bevy", good: "Good for simulations, systems-heavy games" },
    ],
  },
  moretools: {
    eyebrow: "The everyday kit", title: "More tools",
    cards: [
      { name: "Aseprite", tag: "Pixel art · sprite sheets", line: "Animation frames and export; a one-off purchase", cue: "Aseprite" },
      { name: "Krita", tag: "Painting", line: "Concept art and textures; free, GPL", cue: "Krita" },
      { name: "Tiled · LDtk", tag: "Level layout", line: "Free tile-map editors; Phaser reads Tiled maps", cue: "Tiled or" },
      { name: "Substance Painter", tag: "3D texture painting", line: "Paint PBR materials on the model; Adobe subscription", cue: "Substance Painter" },
      { name: "Mixamo", tag: "Rigs · animations", line: "Free with an Adobe account; humanoids only", cue: "Mixamo" },
      { name: "Kenney", tag: "Asset packs", line: "Free CC0 2D, 3D, audio and UI", cue: "Kenney" },
      { name: "sfxr", tag: "Retro sound effects", line: "Jumps, coins, blasts; jsfxr runs in the browser", cue: "Sfxr" },
      { name: "Suno", tag: "Music with vocals", line: "Cloud; paid for commercial use", cue: "Suno" },
    ],
  },
  decide: {
    eyebrow: "The short version", title: "Which engine?",
    rows: [
      { when: "2D game for the web", pick: "Phaser", cue: "A 2D game" },
      { when: "Only drawing, simple rules", pick: "PixiJS", cue: "Only drawing" },
      { when: "Small 3D web scene", pick: "three.js", cue: "A small 3D" },
      { when: "Bigger game, 2D or 3D, web or not", pick: "Godot", cue: "A bigger game" },
      { when: "Mobile and consoles, for money", pick: "Unity", cue: "Mobile and consoles" },
      { when: "Photorealism", pick: "Unreal", cue: "Photorealism" },
    ],
  },
  pipeline: {
    eyebrow: "Making what goes inside", title: "The asset pipeline",
    steps: ["Shape", "Surface", "Motion", "Effects", "Sound", "Music"],
    tools: [["Blender", "Tripo"], ["Blender", "Magnific"], ["Blender", "Tripo"], ["pixelfx"], ["CC0", "ElevenLabs"], ["ACE-Step"]],
    cues: { steps: "shape, surface", tools: "Each tool" },
  },
  blender: {
    eyebrow: "Shape · surface · motion", name: "Blender", line: "The hub of 3D", chips: ["3D", "Your computer", "GPL · free", "Python"],
    rows: [
      { kind: "use", text: "Modelling, textures, rigging, animation, light baking", cue: "modelling, textures" },
      { kind: "how", text: "Headless with Python: kits built by script", cue: "headless with Python" },
      { kind: "how", text: "Everything 3D passes through it", cue: "Everything 3D" },
    ],
    games: { label: "Used in", text: "Nocturne of Ashes · Sierra Roja", cue: "Nocturne's" },
  } as Profile,
  tripo: {
    eyebrow: "Shape · motion · AI", name: "Tripo", line: "Text or image to a 3D model", chips: ["3D", "Cloud", "Paid for commercial use", "Auto-rig"],
    rows: [
      { kind: "use", text: "Props and quick drafts", cue: "Use it for" },
      { kind: "how", text: "Then clean the mesh in Blender", cue: "clean the mesh" },
      { kind: "skip", text: "Rarely matches a hand-made style", cue: "Watch the style" },
    ],
  } as Profile,
  magnific: {
    eyebrow: "Surface · AI", name: "Magnific", line: "An upscaler that invents detail", chips: ["2D", "Cloud", "Paid", "Up to 16×"],
    rows: [
      { kind: "how", text: "Sliders: creativity and resemblance", cue: "sliders for creativity" },
      { kind: "use", text: "Concept art, key art, textures", cue: "Use it for" },
      { kind: "skip", text: "Not for pixel art", cue: "Not for pixel" },
    ],
  } as Profile,
  pixelfx: {
    eyebrow: "Effects", name: "pixelfx", line: "244 pixel-art effects, made of code", chips: ["2D", "In the game", "MIT · free", "No dependencies"],
    rows: [
      { kind: "use", text: "Fire, explosions, magic, weather, pickups", cue: "fire, explosions" },
      { kind: "how", text: "Browser: a small canvas, scaled up sharp", cue: "In a browser game" },
      { kind: "how", text: "Godot: export sprite sheets", cue: "For Godot" },
    ],
    games: { label: "Used in", text: "Emmet", cue: "as in Emmet" },
  } as Profile,
  elevenlabs: {
    eyebrow: "Sound · AI", name: "ElevenLabs", line: "Sound effects and voices from a prompt", chips: ["Audio", "Cloud", "Paid for commercial use", "Voices too"],
    rows: [
      { kind: "how", text: "First: free CC0 recordings (Kenney, Freesound)", cue: "Start with free" },
      { kind: "use", text: "Where no recording fits", cue: "where no recording" },
      { kind: "how", text: "Keep the prompt in the credits", cue: "Keep the prompt" },
    ],
    games: { label: "Planned in", text: "Nocturne of Ashes", cue: "the plan for Nocturne" },
  } as Profile,
  acestep: {
    eyebrow: "Music · AI", name: "ACE-Step", line: "Music on your own computer", chips: ["Music", "Local", "MIT · free", "≈ 2.5 min / 60 s take"],
    rows: [
      { kind: "use", text: "Themes, level loops, victory stings", cue: "a theme" },
      { kind: "how", text: "Two or three takes, chosen by ear", cue: "Make two or three" },
      { kind: "skip", text: "Not for sound effects or speech", cue: "not for sound" },
    ],
    games: { label: "Used in", text: "Emmet", cue: "choose by ear" },
  } as Profile,
  recipes: {
    eyebrow: "Putting it together", title: "Three recipes",
    columns: [
      { title: "2D web arcade", items: ["Phaser", "pixelfx", "CC0 sounds", "ACE-Step"], cue: "A 2D web" },
      { title: "3D browser game", items: ["Godot", "Blender", "Tripo for drafts", "ElevenLabs", "ACE-Step"], cue: "A 3D browser" },
      { title: "Commercial console game", items: ["Unity or Unreal", "the same toolbox"], cue: "A commercial console" },
    ],
  },
  finale: {
    tiers: ["Free", "Local", "Paid"], tierSub: ["first", "next", "where it matters"],
    line: "Choose the engine for the game you are making", cues: { tiers: ["Free first", "local next", "paid where"], line: "And choose" },
  },
  outro: {
    title: "Engines and tools", music: "Music", sources: "Facts from", sourcesText: "the official pages of each engine and tool, December 2026",
    made: "Made with Remotion · everything drawn in code",
  },
};

const ES: typeof EN = {
  part: "Parte",
  usedIn: "Usado en",
  goodFor: "Ideal para",
  eg: "p. ej.",
  intro: { title: "Motores y herramientas", subtitle: "Qué motor, qué herramienta y cuándo" },
  questions: {
    eyebrow: "Antes de elegir", title: "Tres preguntas",
    cards: [
      { q: "¿Dónde se juega?", a: "navegador · móvil · consola" },
      { q: "¿2D o 3D?", a: "sprites planos, o un mundo con profundidad" },
      { q: "¿Editor o código?", a: "un editor visual, o solo código" },
    ],
    footer: "Casi toda la elección sale de las respuestas",
    cues: { cards: ["Dónde se va", "Es 2D", "Y quieres"], footer: "Casi toda" },
  },
  map: {
    eyebrow: "El panorama", title: "Los motores en un mapa", web: "Navegador", native: "Nativo", flat: "2D", deep: "3D",
    light: "librerías web ligeras", heavy: "motores nativos pesados", both: "las dos cosas, y la web",
    cues: { two: "Phaser y PixiJS", three: "three.js para", godot: "En el centro", heavy: "A la derecha" },
  },
  phaser: {
    eyebrow: "2D · navegador", name: "Phaser", line: "Un framework completo de juegos 2D", chips: ["2D", "Web", "MIT · gratis", "TypeScript"],
    good: { text: "Arcades, puzles, plataformas y juegos casuales", examples: "Vampire Survivors (primeras versiones)", cue: "Piensa en arcades" },
    rows: [
      { kind: "use", text: "Arcades y juegos web para móvil", cue: "Úsalo para" },
      { kind: "skip", text: "Cualquier cosa en 3D", cue: "No lo uses" },
    ],
    games: { label: "Usado en", text: "Brickstorm · Emmet", cue: "Brickstorm" },
  },
  pixi: {
    eyebrow: "2D · navegador", name: "PixiJS", line: "Solo un renderizador, y muy rápido", chips: ["2D", "Web", "MIT · gratis", "TypeScript"],
    good: { text: "Puzles, juegos de cartas, páginas interactivas", cue: "Piensa en puzles," },
    rows: [
      { kind: "use", text: "Juegos visuales de reglas sencillas", cue: "Elígelo cuando" },
      { kind: "skip", text: "Física, escenas y sonido: te tocan a ti", cue: "La física" },
    ],
    games: { label: "Usado en", text: "Deflektor", cue: "Deflektor" },
  },
  three: {
    eyebrow: "3D · navegador", name: "three.js", line: "3D en una página web, con WebGL", chips: ["3D", "Web", "MIT · gratis", "JavaScript"],
    good: { text: "Puzles 3D, juguetes de conducción, aventuras isométricas, experiencias web", cue: "Piensa en puzles 3D" },
    rows: [
      { kind: "skip", text: "Sin editor: escenas, animación e interfaz en código", cue: "no tiene editor" },
      { kind: "use", text: "Juegos 3D pequeños o poco habituales", cue: "Va bien" },
    ],
    games: { label: "Usado en", text: "Knight Lore", cue: "Knight Lore" },
  },
  godot: {
    eyebrow: "2D + 3D · web y nativo", name: "Godot", line: "Libre, de código abierto, con editor", chips: ["2D + 3D", "Web · nativo", "MIT · gratis", "GDScript"],
    good: { text: "Plataformas 2D, roguelikes, RPG cenitales, 3D de tamaño medio", examples: "Brotato · Dome Keeper · Cassette Beasts", cue: "Piensa en plataformas" },
    rows: [
      { kind: "skip", text: "Web: renderizador Compatibility, sin GI en tiempo real", cue: "renderizador Compatibility" },
      { kind: "skip", text: "C# no se exporta a la web", cue: "C# no se" },
      { kind: "use", text: "Lo normal para cualquier cosa mayor que un arcade", cue: "Para cualquier cosa" },
    ],
    games: { label: "Usado en", text: "Sierra Roja · Nocturne of Ashes", cue: "Sierra Roja" },
  },
  unity: {
    eyebrow: "2D + 3D · nativo", name: "Unity", line: "El caballo de batalla del móvil y el indie", chips: ["2D + 3D", "Móviles · consolas", "Gratis < 200 000 $ / año", "C#"],
    good: { text: "Móvil, indies 2D y 3D, realidad virtual", examples: "Hollow Knight · Cuphead · Among Us", cue: "Piensa en juegos de móvil" },
    rows: [
      { kind: "how", text: "Una tienda de recursos enorme", cue: "una tienda de recursos" },
      { kind: "skip", text: "Versiones web pesadas", cue: "versiones web" },
      { kind: "use", text: "Juegos comerciales de móvil o consola", cue: "Elígelo para" },
    ],
  },
  unreal: {
    eyebrow: "3D · nativo", name: "Unreal", line: "El techo visual más alto", chips: ["3D", "PC · consolas", "5 % a partir de 1 M$", "C++ · Blueprints"],
    good: { text: "Shooters, mundos abiertos, acción cinematográfica", examples: "Fortnite · Black Myth: Wukong", cue: "Piensa en shooters" },
    rows: [
      { kind: "how", text: "Iluminación en tiempo real, mundos fotorrealistas", cue: "iluminación en tiempo real" },
      { kind: "skip", text: "No exporta al navegador", cue: "no exporta" },
      { kind: "use", text: "3D realista en PC o consola", cue: "Elígelo para" },
    ],
  },
  moreengines: {
    eyebrow: "También conviene conocer", title: "Seis motores más",
    cards: [
      { name: "GameMaker", tag: "2D · escritorio, móvil, consola", line: "2D pulido; gratis sin fines comerciales, un pago para vender", cue: "GameMaker", good: "Para indies 2D pixel art, plataformas · p. ej. Undertale, Pizza Tower" },
      { name: "Defold", tag: "2D · web y móvil", line: "Gratis, Lua, compilaciones diminutas", cue: "Defold", good: "Para juegos casuales de móvil y web" },
      { name: "Construct", tag: "2D · editor en el navegador", line: "Juegos sin programar, por suscripción", cue: "Construct", good: "Para game jams, hipercasuales, enseñanza" },
      { name: "Babylon.js", tag: "3D · web", line: "Física, inspector y herramientas incluidas", cue: "Babylon.js", good: "Para juegos 3D web, visores de productos" },
      { name: "PlayCanvas", tag: "3D · web", line: "Un editor en línea compartido; el motor es MIT", cue: "PlayCanvas", good: "Para juegos 3D web, anuncios jugables" },
      { name: "Bevy", tag: "2D + 3D · Rust", line: "Solo código, sin editor terminado, antes de la 1.0", cue: "Bevy", good: "Para simulaciones, juegos con muchos sistemas" },
    ],
  },
  moretools: {
    eyebrow: "El equipo de cada día", title: "Más herramientas",
    cards: [
      { name: "Aseprite", tag: "Pixel art · hojas de sprites", line: "Fotogramas de animación y exportación; pago único", cue: "Aseprite" },
      { name: "Krita", tag: "Pintura", line: "Arte conceptual y texturas; gratis, GPL", cue: "Krita" },
      { name: "Tiled · LDtk", tag: "Diseño de niveles", line: "Editores de mapas gratis; Phaser lee los mapas de Tiled", cue: "Tiled o" },
      { name: "Substance Painter", tag: "Pintura de texturas 3D", line: "Materiales PBR pintados sobre el modelo; suscripción de Adobe", cue: "Substance Painter" },
      { name: "Mixamo", tag: "Esqueletos · animaciones", line: "Gratis con una cuenta de Adobe; solo humanoides", cue: "Mixamo" },
      { name: "Kenney", tag: "Paquetes de recursos", line: "2D, 3D, audio e interfaz CC0 gratis", cue: "Kenney" },
      { name: "sfxr", tag: "Efectos de sonido retro", line: "Saltos, monedas, disparos; jsfxr funciona en el navegador", cue: "Sfxr" },
      { name: "Suno", tag: "Música con voz", line: "En la nube; de pago para uso comercial", cue: "Suno" },
    ],
  },
  decide: {
    eyebrow: "En resumen", title: "¿Qué motor?",
    rows: [
      { when: "Juego 2D para la web", pick: "Phaser", cue: "Un juego 2D" },
      { when: "Solo dibujo, reglas sencillas", pick: "PixiJS", cue: "Solo dibujo" },
      { when: "Escena 3D pequeña en la web", pick: "three.js", cue: "Una escena 3D" },
      { when: "Juego mayor, 2D o 3D, web o no", pick: "Godot", cue: "Un juego mayor" },
      { when: "Móvil y consolas, para vender", pick: "Unity", cue: "Móvil y consolas" },
      { when: "Fotorrealismo", pick: "Unreal", cue: "Fotorrealismo" },
    ],
  },
  pipeline: {
    eyebrow: "Crear lo que va dentro", title: "La cadena de recursos",
    steps: ["Forma", "Superficie", "Movimiento", "Efectos", "Sonido", "Música"],
    tools: [["Blender", "Tripo"], ["Blender", "Magnific"], ["Blender", "Tripo"], ["pixelfx"], ["CC0", "ElevenLabs"], ["ACE-Step"]],
    cues: { steps: "forma, superficie", tools: "Cada herramienta" },
  },
  blender: {
    eyebrow: "Forma · superficie · movimiento", name: "Blender", line: "El centro del 3D", chips: ["3D", "Tu ordenador", "GPL · gratis", "Python"],
    rows: [
      { kind: "use", text: "Modelado, texturas, rigging, animación, horneado de luz", cue: "modelado, texturas" },
      { kind: "how", text: "Sin interfaz con Python: kits por script", cue: "sin interfaz con Python" },
      { kind: "how", text: "Todo el 3D pasa por él", cue: "Todo el 3D" },
    ],
    games: { label: "Usado en", text: "Nocturne of Ashes · Sierra Roja", cue: "Nocturne se" },
  },
  tripo: {
    eyebrow: "Forma · movimiento · IA", name: "Tripo", line: "De texto o imagen a un modelo 3D", chips: ["3D", "En la nube", "De pago para uso comercial", "Esqueleto automático"],
    rows: [
      { kind: "use", text: "Objetos y bocetos rápidos", cue: "Úsalo para" },
      { kind: "how", text: "Luego limpia la malla en Blender", cue: "limpia la malla" },
      { kind: "skip", text: "Rara vez casa con un estilo hecho a mano", cue: "Cuidado con el estilo" },
    ],
  },
  magnific: {
    eyebrow: "Superficie · IA", name: "Magnific", line: "Un ampliador que inventa detalle", chips: ["2D", "En la nube", "De pago", "Hasta 16×"],
    rows: [
      { kind: "how", text: "Controles: creatividad y parecido", cue: "controles de creatividad" },
      { kind: "use", text: "Arte conceptual, portadas, texturas", cue: "Úsalo para" },
      { kind: "skip", text: "No para pixel art", cue: "No para pixel" },
    ],
  },
  pixelfx: {
    eyebrow: "Efectos", name: "pixelfx", line: "244 efectos de pixel art, hechos de código", chips: ["2D", "Dentro del juego", "MIT · gratis", "Sin dependencias"],
    rows: [
      { kind: "use", text: "Fuego, explosiones, magia, clima, objetos", cue: "fuego, explosiones" },
      { kind: "how", text: "Navegador: lienzo pequeño, ampliado sin suavizar", cue: "En un juego de navegador" },
      { kind: "how", text: "Godot: exporta hojas de sprites", cue: "Para Godot" },
    ],
    games: { label: "Usado en", text: "Emmet", cue: "como en Emmet" },
  },
  elevenlabs: {
    eyebrow: "Sonido · IA", name: "ElevenLabs", line: "Efectos de sonido y voces a partir de un texto", chips: ["Audio", "En la nube", "De pago para uso comercial", "También voces"],
    rows: [
      { kind: "how", text: "Primero: grabaciones CC0 gratis (Kenney, Freesound)", cue: "Empieza por" },
      { kind: "use", text: "Donde ninguna grabación encaje", cue: "donde ninguna grabación" },
      { kind: "how", text: "Guarda el texto en los créditos", cue: "Guarda el texto" },
    ],
    games: { label: "Previsto en", text: "Nocturne of Ashes", cue: "el plan para Nocturne" },
  },
  acestep: {
    eyebrow: "Música · IA", name: "ACE-Step", line: "Música en tu propio ordenador", chips: ["Música", "Local", "MIT · gratis", "≈ 2,5 min por toma de 60 s"],
    rows: [
      { kind: "use", text: "Temas, bucles de nivel, ráfagas de victoria", cue: "un tema" },
      { kind: "how", text: "Dos o tres tomas, elegidas de oído", cue: "Haz dos o tres" },
      { kind: "skip", text: "No para efectos de sonido ni voces", cue: "no para efectos" },
    ],
    games: { label: "Usado en", text: "Emmet", cue: "elige de oído" },
  },
  recipes: {
    eyebrow: "Todo junto", title: "Tres recetas",
    columns: [
      { title: "Arcade 2D para la web", items: ["Phaser", "pixelfx", "Sonidos CC0", "ACE-Step"], cue: "Un arcade 2D" },
      { title: "Juego 3D en el navegador", items: ["Godot", "Blender", "Tripo para bocetos", "ElevenLabs", "ACE-Step"], cue: "Un juego 3D" },
      { title: "Juego comercial de consola", items: ["Unity o Unreal", "la misma caja de herramientas"], cue: "Un juego comercial" },
    ],
  },
  finale: {
    tiers: ["Gratis", "Local", "De pago"], tierSub: ["primero", "después", "donde importe"],
    line: "Elige el motor para el juego que estás haciendo", cues: { tiers: ["Primero lo gratuito", "luego lo local", "lo de pago"], line: "Y elige" },
  },
  outro: {
    title: "Motores y herramientas", music: "Música", sources: "Datos de", sourcesText: "las páginas oficiales de cada motor y herramienta, diciembre de 2026",
    made: "Hecho con Remotion · todo dibujado en código",
  },
};

export const TEXT: L<typeof EN> = { en: EN, es: ES };
