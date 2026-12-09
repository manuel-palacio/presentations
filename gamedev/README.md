# Engines and tools

An animated guide to game development, made with [Remotion](https://www.remotion.dev/): which engine to choose
(Phaser, PixiJS, three.js, Godot, Unity, Unreal) and which tool to use for each step of making assets (Blender, Tripo,
Magnific, pixelfx, ElevenLabs, ACE-Step), plus shorter notes on other popular engines and tools. It names no games:
the genres each engine suits are described, and the pictures only evoke them. In English and Spanish.
Live at https://palace-presentations.fly.dev/gamedev/

- `SOURCE.md`: the presentation script (scenes, narration in both languages, visuals, sources, facts), the authority
  on content. It was written for this repo, not taken from a Drive script, and is generated from `src/slides.ts`
- `src/slides.ts`: scenes, narration (English and Spanish), timing, sources and music, shared by the video and the page;
  the narration runs as subtitles timed by word count
- `src/text.ts`: the words drawn inside the scenes, per language, with the narration phrases (`cue`) that time each
  visual; each engine and tool is a `Profile` (chips, the genres it suits, use / avoid / how rows)
- `src/scenes.tsx`: the scenes and the animated emblem of each engine and tool (a brick-breaker, a neon laser, a
  wire cube, an editor window, a path-traced sphere, a scripted sphere, a point cloud becoming a chest, an upscaling
  scanline, pixel bursts, a waveform, three music takes), all drawn in code; no product logos
- `src/ui.tsx`: palette, fonts (Space Grotesk, Inter, JetBrains Mono, Silkscreen), subtitles, dividers, backdrop
- `web/`: the page with the Remotion Player, chapter buttons, sources and the EN | ES switch
- `public/audio/ambient.m4a`: the music, made for this presentation with ACE-Step 1.5 (run locally, MIT licence):
  a slow ambient piano take, chosen by ear from six, cut before its fade-out and cross-faded end-into-start (6 s) so it
  loops seamlessly under the whole video, normalised to -18 LUFS

Prices and licences come from the official pages in December 2026 (listed in `SOURCES`); check them again when
editing.

```sh
npm install
npm run studio     # edit in Remotion Studio
npm run render     # out/presentation.mp4 (stays local)
npm run still      # out/poster.jpg and out/poster-es.jpg
npm run build      # dist/: the web page, assets and posters
```
