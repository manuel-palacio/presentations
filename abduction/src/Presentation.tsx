import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Grain, LangContext, Subtitles, clamp, useLang } from "./ui";
import { DividerCard, Finale, Intro, Outro, Questions, Reasoning, Shift, Theme1, Theme2, Theme3, Theme4 } from "./scenes";
import { FADE, FPS, LANGS, Lang, MUSIC, SCENES, Scene, TOTAL_FRAMES, contentFrames, sceneFrames, sceneLead, sceneStarts, subtitles, voiceClips } from "./slides";

export type PresentationProps = { lang: Lang };

const CONTENT: Record<string, React.FC> = {
  intro: Intro, shift: Shift, reasoning: Reasoning, theme1: Theme1, theme2: Theme2, theme3: Theme3, theme4: Theme4,
  questions: Questions, finale: Finale, outro: Outro,
};

/** The scene's content, faded in and out, with its narration as subtitles on top. */
const SceneContent: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const lang = useLang();
  const { durationInFrames } = useVideoConfig();
  const opacity = Math.min(interpolate(frame, [0, FADE], [0, 1], clamp), interpolate(frame, [durationInFrames - FADE, durationInFrames], [1, 0], clamp));
  const Content = CONTENT[scene.id];
  return (
    <AbsoluteFill style={{ opacity }}>
      <Content />
      <Subtitles subs={subtitles(scene, lang)} />
      {voiceClips(scene, lang).map((clip) => (
        <Sequence key={clip.src} from={clip.from} durationInFrames={clip.frames + 6} name="voice" layout="none">
          <Audio src={staticFile(clip.src)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const STARTS = sceneStarts();
const OUTRO = STARTS[SCENES.findIndex((s) => s.id === "outro")];

/** Absolute frames during which the voice speaks, per language. */
const SPEAKING = Object.fromEntries(LANGS.map((lang) => [lang, SCENES.flatMap((scene, i) =>
  voiceClips(scene, lang).map((c) => [STARTS[i] + sceneLead(scene) + c.from, STARTS[i] + sceneLead(scene) + c.from + c.frames] as const))])) as Record<Lang, (readonly [number, number])[]>;

const DUCK = 12; // frames to fade the music down before the voice and back up after it

/** 0 while the voice is silent, 1 while it speaks, with soft ramps. */
const speaking = (frame: number, lang: Lang) =>
  SPEAKING[lang].reduce((m, [a, b]) => Math.max(m, interpolate(frame, [a - DUCK, a, b, b + DUCK * 2], [0, 1, 1, 0], clamp)), 0);

/** The piano bed: low under the voice, up in the pauses and the credits, fading out at the end. */
const musicVolume = (frame: number, lang: Lang) => {
  const level = interpolate(speaking(frame, lang), [0, 1], [0.32, 0.08]);
  return level * Math.min(interpolate(frame, [0, FPS], [0, 1], clamp), interpolate(frame, [OUTRO + 30, TOTAL_FRAMES], [1, 0], clamp));
};

/** The whole presentation in one language (`lang` prop); timing is the same in every language. */
export const Presentation: React.FC<PresentationProps> = ({ lang = "en" }) => (
  <LangContext.Provider value={lang}>
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <Audio src={staticFile(MUSIC.src)} volume={(f) => musicVolume(f, lang)} />
    {SCENES.map((scene, i) => (
      <Sequence key={scene.id} from={STARTS[i]} durationInFrames={sceneFrames(scene)} name={scene.id}>
        {scene.divider ? (
          <Sequence durationInFrames={sceneLead(scene)} name="divider">
            <DividerCard numeral={scene.divider.numeral} title={scene.divider.title[lang]} />
          </Sequence>
        ) : null}
        <Sequence from={sceneLead(scene)} durationInFrames={contentFrames(scene)} name="content"><SceneContent scene={scene} /></Sequence>
      </Sequence>
    ))}
    <Grain />
  </AbsoluteFill>
  </LangContext.Provider>
);
