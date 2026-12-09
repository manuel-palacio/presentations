# Engines and tools / Motores y herramientas

Presentation source (Remotion). Written for this repo in December 2026 from the owner's own games and the official pages listed below; no outside script. The narration in English and Spanish below is the authority for `src/slides.ts`.

**Tagline:** A field guide to making games: which engine, which tool, and when / Una guía de campo para hacer juegos: qué motor, qué herramienta y cuándo

Format: 1920×1080, 30 fps, no voice (subtitles), two parts. Part I on "Pixel Peeker Polka (faster)", part II on "Enchanted Journey" (Kevin MacLeod (incompetech.com), CC BY 3.0).

### 1. Title (0:00, 11 s)

*Visual:* Pixels gather under the title; a wire cube turns behind it; PRESS START.

- **EN:** Phaser or Godot? Blender or Tripo? A guide to choosing the engine, and the tools, for the game in front of you.
- **ES:** ¿Phaser o Godot? ¿Blender o Tripo? Una guía para elegir el motor, y las herramientas, del juego que tienes delante.

## Part I: The engines / Los motores

### 2. Three questions (0:11, 23 s)

*Visual:* Three cards: where it runs, 2D or 3D, editor or code.

- **EN:** Before choosing an engine, answer three questions. Where will the game run: a browser tab, a phone, a console? Is it 2D or 3D? And do you want an editor, or only code? Most of the choice follows from those answers.
- **ES:** Antes de elegir un motor, responde a tres preguntas. ¿Dónde se va a jugar: en una pestaña del navegador, en un móvil, en una consola? ¿Es 2D o 3D? ¿Y quieres un editor, o solo código? Casi toda la elección sale de esas respuestas.

### 3. The map (0:34, 23 s)

*Visual:* Engines on a map: x from browser to native, y from 2D to 3D.

- **EN:** Put the engines on a map. On the left, the light web libraries: Phaser and PixiJS for 2D, three.js for 3D. In the middle, Godot, which does both and exports to the browser. On the right, the heavy engines for native builds: Unity and Unreal.
- **ES:** Pon los motores en un mapa. A la izquierda, las librerías web ligeras: Phaser y PixiJS para 2D, three.js para 3D. En el centro, Godot, que hace las dos cosas y exporta al navegador. A la derecha, los motores pesados para compilaciones nativas: Unity y Unreal.

### 4. Phaser (0:57, 26 s)

*Visual:* Card: a breakout game plays itself.

- **EN:** Phaser is a complete 2D game framework for the browser: scenes, sprites, physics, input, sound and tweens, written in TypeScript. Think arcade, puzzle, platform and casual games. Use it for arcade and mobile web games, like Brickstorm and Emmet. Don't use it for 3D.
- **ES:** Phaser es un framework completo de juegos 2D para el navegador: escenas, sprites, física, controles, sonido y animaciones, escrito en TypeScript. Piensa en arcades, puzles, plataformas y juegos casuales. Úsalo para juegos arcade y juegos web para móvil, como Brickstorm y Emmet. No lo uses para 3D.

### 5. PixiJS (1:23, 26 s)

*Visual:* Card: a neon laser with bloom bounces off mirrors.

- **EN:** PixiJS is only a renderer: very fast 2D drawing, with filters like bloom, and nothing else. Think puzzles, card games and lively interactive pages. Choose it when the game is mostly visual and its rules are simple, as in Deflektor. Physics, scenes and sound are up to you.
- **ES:** PixiJS es solo un renderizador: dibujo 2D muy rápido, con filtros como el bloom, y nada más. Piensa en puzles, juegos de cartas y páginas interactivas llenas de vida. Elígelo cuando el juego es sobre todo visual y sus reglas son sencillas, como en Deflektor. La física, las escenas y el sonido corren de tu cuenta.

### 6. three.js (1:49, 27 s)

*Visual:* Card: a wire cube over a perspective floor.

- **EN:** Three.js draws 3D in a web page with WebGL. Think 3D puzzles, driving toys, isometric adventures and web experiences. It is light and flexible, but it has no editor: scenes, animation and interface are code you write yourself. Good for a small or unusual 3D game, like Knight Lore's isometric rooms.
- **ES:** Three.js dibuja 3D en una página web con WebGL. Piensa en puzles 3D, juguetes de conducción, aventuras isométricas y experiencias web. Es ligero y flexible, pero no tiene editor: las escenas, la animación y la interfaz son código que escribes tú. Va bien para un juego 3D pequeño o poco habitual, como las salas isométricas de Knight Lore.

### 7. Godot (2:16, 34 s)

*Visual:* Card: an editor window (scene tree, viewport, inspector).

- **EN:** Godot is free and open source, with an editor for 2D and 3D, its own language, GDScript, and export to the web. Think 2D platformers, roguelikes, top-down RPGs and mid-sized 3D. Sierra Roja and Nocturne of Ashes run on it. In the browser it uses the Compatibility renderer, so no real-time global illumination, and C# does not export to the web. For anything bigger than an arcade game, it's the default.
- **ES:** Godot es libre y de código abierto, con un editor para 2D y 3D, su propio lenguaje, GDScript, y exportación a la web. Piensa en plataformas 2D, roguelikes, RPG con vista cenital y 3D de tamaño medio. Sierra Roja y Nocturne of Ashes funcionan con él. En el navegador usa el renderizador Compatibility, así que no hay iluminación global en tiempo real, y C# no se exporta a la web. Para cualquier cosa mayor que un arcade, es la opción por defecto.

### 8. Unity (2:50, 31 s)

*Visual:* Card: one project builds to phone, gamepad and monitor; asset tiles fill in.

- **EN:** Unity is the workhorse of mobile and indie games: C#, a huge asset store, and builds for every phone and console. Think mobile games, 2D and 3D indies, and virtual reality. The Personal plan is free below two hundred thousand dollars a year in revenue and funding. Its web builds are heavy. Choose it for a commercial mobile or console game.
- **ES:** Unity es el caballo de batalla de los juegos para móvil e independientes: C#, una tienda de recursos enorme y compilaciones para cualquier móvil y consola. Piensa en juegos de móvil, indies 2D y 3D, y realidad virtual. El plan Personal es gratis por debajo de doscientos mil dólares al año de ingresos y financiación. Sus versiones web pesan mucho. Elígelo para un juego comercial de móvil o de consola.

### 9. Unreal (3:21, 28 s)

*Visual:* Card: a moving sun lights a sphere; rays and a soft shadow.

- **EN:** Unreal has the highest visual ceiling: real-time lighting, photoreal worlds, C++ and Blueprints. Think shooters, open worlds and cinematic action. It is free until a game earns a million dollars, then the royalty is five percent. But it has no browser export. Choose it for a realistic 3D game on PC or console.
- **ES:** Unreal tiene el techo visual más alto: iluminación en tiempo real, mundos fotorrealistas, C++ y Blueprints. Piensa en shooters, mundos abiertos y acción cinematográfica. Es gratis hasta que un juego ingresa un millón de dólares; a partir de ahí, la regalía es del cinco por ciento. Pero no exporta al navegador. Elígelo para un juego 3D realista en PC o consola.

### 10. More engines (3:49, 30 s)

*Visual:* A grid of six engine cards, each appearing as it is named.

- **EN:** Six more worth knowing. GameMaker: polished 2D, free for non-commercial use, one payment to sell. Defold: free, Lua, tiny builds for web and mobile. Construct: 2D without code, in the browser. Babylon.js and PlayCanvas: 3D for the web, with more built in than three.js. Bevy: Rust and code only, still before version one.
- **ES:** Seis más que conviene conocer. GameMaker: 2D muy pulido, gratis para uso no comercial, un pago único para vender. Defold: gratis, Lua, compilaciones diminutas para web y móvil. Construct: 2D sin programar, en el navegador. Babylon.js y PlayCanvas: 3D para la web, con más cosas incluidas que three.js. Bevy: Rust y solo código, todavía antes de la versión uno.

### 11. Decide (4:19, 25 s)

*Visual:* Six conditions, each arrowing to its engine.

- **EN:** So, the short version. A 2D game for the web: Phaser. Only drawing, simple rules: PixiJS. A small 3D web scene: three.js. A bigger game, 2D or 3D, in the browser or not: Godot. Mobile and consoles, for money: Unity. Photorealism: Unreal.
- **ES:** Así que, en resumen. Un juego 2D para la web: Phaser. Solo dibujo y reglas sencillas: PixiJS. Una escena 3D pequeña en la web: three.js. Un juego mayor, 2D o 3D, en el navegador o no: Godot. Móvil y consolas, para vender: Unity. Fotorrealismo: Unreal.

## Part II: The toolbox / La caja de herramientas

### 12. The pipeline (4:44, 22 s)

*Visual:* Six steps on a belt; the tools drop under each step.

- **EN:** An engine runs the game, but someone has to make what goes inside it. Every asset follows a pipeline: shape, surface, motion, effects, sound and music. Each tool fits one or two steps.
- **ES:** Un motor hace funcionar el juego, pero alguien tiene que crear lo que va dentro. Cada recurso sigue una cadena: forma, superficie, movimiento, efectos, sonido y música. Cada herramienta encaja en uno o dos pasos.

### 13. Blender (5:06, 25 s)

*Visual:* Card: a wire sphere with vertices, and the Python that drives it.

- **EN:** Blender is the hub of 3D: modelling, textures, rigging, animation and light baking, all free. It also runs headless with Python, so Nocturne's arches, vaults and characters are built by script. Everything 3D passes through it, even what other tools make.
- **ES:** Blender es el centro del 3D: modelado, texturas, rigging, animación y horneado de luz, todo gratis. Además funciona sin interfaz con Python, así que los arcos, las bóvedas y los personajes de Nocturne se construyen por script. Todo el 3D pasa por él, incluso lo que hacen otras herramientas.

### 14. Tripo (5:31, 26 s)

*Visual:* Card: a prompt; points gather into a chest; faces fill in.

- **EN:** Tripo turns a text prompt or an image into a textured 3D model, and can rig and animate it. Use it for props and quick drafts, then clean the mesh in Blender. Commercial use needs a paid plan. Watch the style: generated models rarely match a hand-made look.
- **ES:** Tripo convierte un texto o una imagen en un modelo 3D con texturas, y puede ponerle esqueleto y animarlo. Úsalo para objetos y bocetos rápidos, y luego limpia la malla en Blender. El uso comercial requiere un plan de pago. Cuidado con el estilo: los modelos generados rara vez casan con un aspecto hecho a mano.

### 15. Magnific (5:57, 22 s)

*Visual:* Card: a scanline turns a blocky sunset into a sharp one; ×1 to ×16.

- **EN:** Magnific is an AI upscaler: it enlarges an image up to sixteen times and invents plausible detail, with sliders for creativity and resemblance. Use it for concept art, key art and textures. Not for pixel art: it would smooth the pixels away. It's paid.
- **ES:** Magnific es un ampliador con IA: agranda una imagen hasta dieciséis veces e inventa detalle verosímil, con controles de creatividad y parecido. Úsalo para arte conceptual, ilustraciones de portada y texturas. No para pixel art: suavizaría los píxeles hasta borrarlos. Es de pago.

### 16. pixelfx (6:19, 24 s)

*Visual:* Card: pixel bursts and a pixel fire.

- **EN:** Pixelfx is a library of two hundred and forty-four code-driven pixel-art effects: fire, explosions, magic, weather and pickups. Free, under the MIT licence. In a browser game, draw them into a small canvas scaled up sharply, as in Emmet. For Godot, export sprite sheets.
- **ES:** Pixelfx es una librería de doscientos cuarenta y cuatro efectos de pixel art hechos con código: fuego, explosiones, magia, clima y objetos que se recogen. Gratis, con licencia MIT. En un juego de navegador, dibújalos en un lienzo pequeño ampliado sin suavizar, como en Emmet. Para Godot, exporta hojas de sprites.

### 17. ElevenLabs (6:43, 23 s)

*Visual:* Card: a prompt becomes a footsteps waveform with a playhead.

- **EN:** ElevenLabs generates sound effects and voices from a text prompt. Start with free CC0 recordings, from Kenney or Freesound, and use ElevenLabs where no recording fits: that is the plan for Nocturne. Commercial use needs a paid plan. Keep the prompt in the credits.
- **ES:** ElevenLabs genera efectos de sonido y voces a partir de un texto. Empieza por grabaciones CC0 gratuitas, de Kenney o Freesound, y usa ElevenLabs donde ninguna grabación encaje: es el plan para Nocturne. El uso comercial requiere un plan de pago. Guarda el texto en los créditos.

### 18. ACE-Step (7:06, 26 s)

*Visual:* Card: three takes of a cue; take 2 gets the check mark.

- **EN:** ACE-Step makes music on your own computer, for free: a theme, a level loop, a victory sting, in a named style, tempo and key. About two and a half minutes for a sixty-second take. Make two or three takes and choose by ear. It's for music, not for sound effects or speech.
- **ES:** ACE-Step hace música en tu propio ordenador, gratis: un tema, un bucle de nivel, una ráfaga de victoria, con un estilo, un tempo y una tonalidad concretos. Unos dos minutos y medio por cada toma de sesenta segundos. Haz dos o tres tomas y elige de oído. Es para música, no para efectos de sonido ni voces.

### 19. More tools (7:32, 32 s)

*Visual:* A grid of eight tool cards, each appearing as it is named.

- **EN:** And the everyday tools. Aseprite for pixel art and sprite animation, Krita for painting. Tiled or LDtk to lay out levels. Substance Painter to paint 3D textures. Mixamo: free rigs and animations for humanoid characters. Kenney: thousands of free CC0 assets. Sfxr for retro sound effects in seconds. Suno: music in the cloud, with vocals, paid for commercial use.
- **ES:** Y las herramientas de cada día. Aseprite para pixel art y animación de sprites, Krita para pintar. Tiled o LDtk para montar niveles. Substance Painter para pintar texturas 3D. Mixamo: esqueletos y animaciones gratis para personajes humanoides. Kenney: miles de recursos CC0 gratuitos. Sfxr para efectos de sonido retro en segundos. Suno: música en la nube, con voz, de pago para uso comercial.

### 20. Three recipes (8:04, 27 s)

*Visual:* Three recipe cards.

- **EN:** Three recipes. A 2D web arcade: Phaser, pixelfx, CC0 sounds and ACE-Step music. A 3D browser game: Godot and Blender, Tripo for drafts, ElevenLabs where recordings fall short, and ACE-Step. A commercial console game: Unity or Unreal, with the same toolbox.
- **ES:** Tres recetas. Un arcade 2D para la web: Phaser, pixelfx, sonidos CC0 y música de ACE-Step. Un juego 3D para el navegador: Godot y Blender, Tripo para bocetos, ElevenLabs donde las grabaciones no llegan, y ACE-Step. Un juego comercial de consola: Unity o Unreal, con la misma caja de herramientas.

### 21. The rule (8:31, 16 s)

*Visual:* Three tiers: Free, Local, Paid; then the closing line.

- **EN:** Free first, local next, paid where it makes a real difference. And choose the engine for the game you are making, not the one you dream of.
- **ES:** Primero lo gratuito, luego lo local, y lo de pago donde marque una diferencia real. Y elige el motor para el juego que estás haciendo, no para el que sueñas.

### 22. Credits (8:47, 10 s)

*Visual:* Credits.

## Sources

- [Phaser](https://phaser.io/)
- [PixiJS](https://pixijs.com/)
- [three.js](https://threejs.org/)
- [Godot: exporting for the web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html)
- [Unity: plans and pricing](https://unity.com/products/pricing-updates)
- [Unreal Engine: licensing](https://www.unrealengine.com/en-US/license)
- [Blender](https://www.blender.org/)
- [Tripo](https://www.tripo3d.ai/)
- [Magnific: image upscaler](https://www.magnific.com/ai/image-upscaler)
- [pixelfx](https://github.com/patch-gg/pixelfx)
- [ElevenLabs: sound effects](https://elevenlabs.io/docs/help-center/product/core-capabilities/sound-effects)
- [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5)
- [GameMaker](https://gamemaker.io/)
- [Defold](https://defold.com/)
- [Construct](https://www.construct.net/)
- [Babylon.js](https://www.babylonjs.com/)
- [PlayCanvas](https://playcanvas.com/)
- [Bevy](https://bevy.org/)
- [Aseprite](https://www.aseprite.org/)
- [Krita](https://krita.org/)
- [Tiled](https://www.mapeditor.org/)
- [LDtk](https://ldtk.io/)
- [Substance 3D Painter](https://www.adobe.com/products/substance3d/apps/painter.html)
- [Mixamo](https://www.mixamo.com/)
- [Kenney](https://kenney.nl/)
- [jsfxr](https://sfxr.me/)
- [Suno](https://suno.com/)

Prices and licences were checked in December 2026 and change often.

## Facts and where they come from

- Engines used in the owner's games: Brickstorm and Emmet (Phaser), Deflektor (PixiJS), Knight Lore (three.js), Sierra Roja and Nocturne of Ashes (Godot 4.7, Compatibility renderer, web export). Blender scripts build Nocturne's and Sierra Roja's models; pixelfx and ACE-Step are used in Emmet; ElevenLabs is planned for Nocturne's sound (not shipped yet).
- Example games on the cards (well documented): Vampire Survivors began on Phaser (until 1.6); Brotato, Dome Keeper and Cassette Beasts on Godot; Hollow Knight, Cuphead and Among Us on Unity; Fortnite and Black Myth: Wukong on Unreal; Undertale and Pizza Tower on GameMaker. No examples are given where none could be confirmed.
- Godot: C# does not export to the web in Godot 4; the web uses the Compatibility (WebGL 2) renderer, without real-time global illumination.
- Unity: Personal is free for less than $200,000 of revenue and funds raised in the last 12 months; the runtime fee was cancelled.
- Unreal: 5 % royalty on gross revenue after a product's first $1 million; no supported browser export.
- Tripo: text or image to textured 3D, automatic rigging and animation; commercial use needs a paid plan.
- Magnific (Freepik, renamed Magnific in 2026): upscales up to 16× with Creativity and Resemblance controls; paid.
- pixelfx: 244 code-driven pixel-art effects, MIT, no dependencies; sprite-sheet export for other engines.
- ElevenLabs: sound effects and voices from text; commercial use on paid plans.
- GameMaker: free for non-commercial use, one-time commercial licence; Defold: free, source-available licence derived from Apache 2.0; Bevy: Rust, 0.20 in October 2026, no finished editor.
- Mixamo: free with an Adobe account, royalty-free, auto-rigging for humanoid characters only. Suno: commercial use only for songs made on a paid plan.
- ACE-Step 1.5: local music generation, MIT; about 2.5 minutes of work for a 60 s take on the owner's machine.

