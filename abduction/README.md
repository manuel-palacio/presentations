# The Human Sanctuary

An animated presentation on abduction, deciding with incomplete data, resilience to uncertainty and education in the
age of AI, after ideas by Javier G. Recuenco, made with [Remotion](https://www.remotion.dev/).
Live (once deployed) at https://palace-presentations.fly.dev/abduction/

- `SOURCE.md`: the presentation script (scenes, on-screen text, narration, sources), the authority on content
- `src/slides.ts`: scenes, narration (English and Spanish), timing and music (shared by the video and the web page);
  the narration is spoken and shown as subtitles timed to the voice; each scene lasts as long as its narration in the
  longer language, so both languages keep the same timing
- `public/voice/<lang>/<scene>-<n>.mp3`, `src/voice.json`: the narration, one clip per sentence, read by a synthetic
  voice (Google Cloud Text-to-Speech, Chirp 3 HD "Charon": `en-GB` and `es-ES`), with each clip's duration. This is
  the one presentation with a voice, at Manu's request; the music plays under it, lower while the voice speaks
- `scripts/narrate.mjs`: makes the clips and `voice.json` from `scripts/lines.json` (the narration's sentences).
  After changing any narration, regenerate `lines.json` (one entry per sentence of `SCENES`), delete the changed
  clips and run on a Mac logged in to gcloud: `node scripts/narrate.mjs scripts/lines.json . road-trip-service`
  (it uses `afinfo` for durations and skips clips that already exist)
- `src/text.ts`: the words drawn inside the scenes, in English and Spanish, with the narration phrases (`cues`) that
  time each visual in that language; the composition takes `lang` (`"en"` | `"es"`), e.g. `--props='{"lang":"es"}'`
- `src/scenes.tsx`, `src/ui.tsx`: the 10 scenes (dot field, inference cards, data grids, stress curve, bell curve…)
  and shared pieces (subtitles, film grain, vignette); everything is drawn in code, no images
- `src/Presentation.tsx`: the Remotion composition (1920×1080, 30 fps, about 5 min, set by the narration)
- `web/`: the page with the interactive Remotion Player, chapter buttons and the EN | ES switch
- `public/audio/`: Satie, *Gymnopédie No. 1*, played by Robin Alciatore (Musopen, public domain), the same file as `kundera/`
- `public/fonts/`: Playfair Display and Inter, Latin subsets from Fontsource (SIL Open Font License, texts alongside),
  self-hosted through `@remotion/fonts` so the video also renders where Google Fonts can't be reached

```sh
npm install
npm run studio     # edit in Remotion Studio
npm run render     # out/presentation.mp4 (not published)
npm run still      # out/poster.jpg and out/poster-es.jpg
npm run build      # dist/ (web page + both posters)
cd .. && ./build-site.sh && fly deploy --ha=false --remote-only   # the shared site, see ../README.md
```
