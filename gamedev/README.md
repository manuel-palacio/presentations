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
- `public/audio/me-im-not.m4a`: the music, Nine Inch Nails, "Me, I'm Not" (instrumental, from the band's remix site;
  the song is on *The Slip*, released under CC BY-NC-SA 3.0), chosen by Manu. Cut before its closing silence,
  cross-faded end-into-start (6 s) so it loops under the whole video, normalised to -18 LUFS. Share-alike: the page
  credits it and marks the video as CC BY-NC-SA 3.0 too; keep it that way (non-commercial, credited) while it is used

Prices and licences come from the official pages in December 2026 (listed in `SOURCES`); check them again when
editing.

```sh
npm install
npm run studio     # edit in Remotion Studio
npm run render     # out/presentation.mp4 (stays local)
npm run still      # out/poster.jpg and out/poster-es.jpg
npm run build      # dist/: the web page, assets and posters
```
