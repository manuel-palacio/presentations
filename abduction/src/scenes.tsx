// One component per scene of SOURCE.md. Frames are relative to the scene's content (after any divider);
// `useAt()` finds when a phrase is reached in the narration, so visuals land with their subtitles.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Beat, C, Eyebrow, clamp, fadeBetween, sans, serif, useAt, useLang, useSpring, useText } from "./ui";
import { META, MUSIC, tr } from "./slides";

const ease = { ...clamp, easing: Easing.inOut(Easing.ease) };

const title: React.CSSProperties = { fontFamily: serif, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: C.paper };

/** The motif: a regular field of dots (the known, the pattern) with one amber dot out of place (the surprise). */
const DotField: React.FC<{ cols: number; rows: number; gap: number; glow?: number; opacity?: number; odd?: [number, number] }> = ({
  cols, rows, gap, glow = 1, opacity = 1, odd = [cols - 3, 1],
}) => {
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const isOdd = c === odd[0] && r === odd[1];
      dots.push(
        <circle key={`${r}-${c}`} cx={c * gap + gap / 2 + (isOdd ? gap * 0.42 : 0)} cy={r * gap + gap / 2 + (isOdd ? gap * 0.38 : 0)}
          r={isOdd ? 7 + 3 * glow : 3.2} fill={isOdd ? C.gold : C.inkDim} opacity={isOdd ? 0.4 + 0.6 * glow : 0.9} />,
      );
    }
  return <svg width={cols * gap} height={rows * gap} style={{ opacity }}>{dots}</svg>;
};

// ---- Section divider ------------------------------------------------------------------------------------

export const DividerCard: React.FC<{ numeral: string; title: string }> = ({ numeral, title: text }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = fadeBetween(frame, 0, durationInFrames, 15);
  const p = useSpring(4);
  const t = useSpring(14);
  const rule = interpolate(frame, [10, 50], [0, 1], ease);
  return (
    <AbsoluteFill style={{ backgroundColor: "#090c0f", justifyContent: "center", alignItems: "center", opacity }}>
      <div style={{ fontFamily: serif, fontSize: 200, lineHeight: 1, color: C.gold, opacity: p, transform: `scale(${0.94 + p * 0.06})` }}>{numeral}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, margin: "28px 0 30px" }}>
        <div style={{ width: 380 * rule, height: 2, backgroundColor: C.line }} />
        <svg width={24} height={24} style={{ opacity: rule }}><circle cx={12} cy={12} r={8} fill={C.gold} /></svg>
        <div style={{ width: 380 * rule, height: 2, backgroundColor: C.line }} />
      </div>
      <div style={{ opacity: t, transform: `translateY(${(1 - t) * 26}px)`, fontFamily: serif, fontSize: 72, color: C.paper, textAlign: "center", maxWidth: 1500 }}>
        {text}
      </div>
    </AbsoluteFill>
  );
};

// ---- 1 · intro --------------------------------------------------------------------------------------------

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().intro;
  const glow = 0.5 + 0.5 * Math.sin(frame / 14);
  const field = interpolate(frame, [0, 40], [0, 0.55], clamp);
  let index = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 70, left: 120 }}><DotField cols={28} rows={13} gap={60} glow={glow} opacity={field} odd={[23, 9]} /></div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(15,19,23,0.94) 28%, rgba(15,19,23,0.15) 72%)" }} />
      <Beat from={8} style={{ position: "absolute", top: 268, width: "100%", textAlign: "center", fontFamily: sans, fontSize: 26, letterSpacing: 8,
        textTransform: "uppercase", color: C.gold, fontWeight: 500 }}>
        {t.by}
      </Beat>
      <div style={{ position: "absolute", top: 336, width: "100%", textAlign: "center", fontFamily: serif, fontWeight: 700, fontSize: 140, lineHeight: 1.05, color: C.paper }}>
        {t.title.split("").map((ch, i) => {
          const delay = 20 + 2 * index++;
          return <span key={i} style={{ opacity: interpolate(frame, [delay, delay + 18], [0, 1], clamp) }}>{ch}</span>;
        })}
      </div>
      <Beat from={120} style={{ position: "absolute", top: 530, width: "100%", textAlign: "center", fontFamily: serif, fontStyle: "italic", fontSize: 52, color: C.dim }}>
        {t.sub}
      </Beat>
    </AbsoluteFill>
  );
};

// ---- 2 · shift --------------------------------------------------------------------------------------------

export const Shift: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().shift;
  const at = useAt();
  const from = at("shift", t.cues.tasks);
  const q = at("shift", t.cues.question);
  const dim = interpolate(frame, [q - 10, q + 20], [1, 0.32], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Eyebrow color={C.blue} style={{ position: "absolute", left: 160, top: 96 }}>{t.eyebrow}</Eyebrow>
      <Beat from={6} style={{ position: "absolute", left: 160, top: 150, ...title, fontSize: 62, maxWidth: 1600 }}>{t.title}</Beat>
      <div style={{ position: "absolute", left: 160, top: 350, opacity: dim }}>
        {t.tasks.map((task, i) => {
          const s = from + i * 22;
          const check = interpolate(frame, [s + 14, s + 34], [0, 1], ease);
          return (
            <Beat key={task} from={s} style={{ display: "flex", alignItems: "center", gap: 26, height: 96 }}>
              <svg width={52} height={52} viewBox="0 0 52 52">
                <rect x={2} y={2} width={48} height={48} rx={10} fill="none" stroke={C.blue} strokeWidth={3} />
                <path d="M14 27 L 23 36 L 39 17" fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
                  strokeDasharray={40} strokeDashoffset={40 * (1 - check)} />
              </svg>
              <span style={{ fontFamily: sans, fontSize: 48, color: C.paper, fontWeight: 500 }}>{task}</span>
              <span style={{ fontFamily: sans, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: C.blue, opacity: check }}>{t.automated}</span>
            </Beat>
          );
        })}
      </div>
      <Beat from={q} style={{ position: "absolute", right: 180, top: 470, fontFamily: serif, fontStyle: "italic", fontSize: 120, color: C.gold }}>
        {t.question}
      </Beat>
    </AbsoluteFill>
  );
};

// ---- 3 · reasoning ----------------------------------------------------------------------------------------

export const Reasoning: React.FC = () => {
  const t = useText().reasoning;
  const at = useAt();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Eyebrow style={{ position: "absolute", left: 160, top: 110 }}>{t.eyebrow}</Eyebrow>
      <div style={{ position: "absolute", left: 160, right: 160, top: 220, display: "flex", gap: 48 }}>
        {t.cards.map((card, i) => {
          const human = i === 2;
          return (
            <Beat key={card.name} from={at("reasoning", t.cues[i])} style={{ flex: 1 }}>
              <div style={{ height: 560, borderRadius: 18, padding: "50px 44px", background: C.card,
                border: `2px solid ${human ? C.gold : C.line}`, boxShadow: human ? "0 0 80px rgba(224,162,59,0.18)" : "none",
                display: "flex", flexDirection: "column", gap: 34 }}>
                <div style={{ fontFamily: sans, fontSize: 24, letterSpacing: 6, color: human ? C.gold : C.blue }}>0{i + 1}</div>
                <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 68, color: C.paper }}>{card.name}</div>
                <div style={{ fontFamily: sans, fontSize: 40, color: human ? C.gold : C.paper, fontWeight: 500 }}>{card.line}</div>
                <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 38, lineHeight: 1.3, color: C.dim }}>{card.note}</div>
              </div>
            </Beat>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---- 4 · theme 1: abduction ---------------------------------------------------------------------------------

export const Theme1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().abduction;
  const at = useAt();
  const anomaly = at("theme1", t.cues.anomaly);
  const hyp = at("theme1", t.cues.hypothesis);
  const test = at("theme1", t.cues.test);
  const quote = at("theme1", t.cues.quote);
  const steps = [anomaly, hyp, test];
  const glow = interpolate(frame, [anomaly, anomaly + 20], [0, 1], clamp) * (0.65 + 0.35 * Math.sin(frame / 9));
  const board = interpolate(frame, [quote - 10, quote + 20], [1, 0], clamp);
  const line = interpolate(frame, [hyp, hyp + 40], [0, 1], ease);
  const ring = interpolate(frame, [test, test + 30], [0, 1], ease);
  // The odd dot sits at column 9, row 2 of the field (field origin 460, 340; gap 70), offset by the DotField nudge.
  const ox = 460 + 9 * 70 + 35 + 29.4;
  const oy = 340 + 2 * 70 + 35 + 26.6;
  const hx = 1430;
  const hy = 450;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <div style={{ opacity: board }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
          {t.steps.map((step, i) => {
            const on = interpolate(frame, [steps[i], steps[i] + 16], [0, 1], clamp);
            return (
              <React.Fragment key={step}>
                {i ? <div style={{ fontFamily: sans, fontSize: 44, color: C.dim, opacity: on }}>→</div> : null}
                <div style={{ opacity: 0.25 + 0.75 * on, fontFamily: sans, fontSize: 38, fontWeight: 500, padding: "14px 34px", borderRadius: 999,
                  border: `2px solid ${on > 0.5 ? (i === 0 ? C.red : C.gold) : C.line}`, color: C.paper }}>{step}</div>
              </React.Fragment>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 460, top: 340 }}>
          <DotField cols={10} rows={6} gap={70} glow={glow} odd={[9, 2]} />
        </div>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <circle cx={ox} cy={oy} r={22 + 18 * glow} fill="none" stroke={C.red} strokeWidth={3} opacity={glow * 0.8} />
          <path d={`M ${ox + 30} ${oy - 6} Q ${(ox + hx) / 2} ${oy - 160} ${hx - 70} ${hy}`} fill="none" stroke={C.gold} strokeWidth={4}
            pathLength={1} style={{ strokeDasharray: `${line} 1` }} />
          <circle cx={hx} cy={hy} r={64} fill={C.card} stroke={C.gold} strokeWidth={4} opacity={line} />
          <text x={hx} y={hy + 26} textAnchor="middle" fontFamily={serif} fontWeight={700} fontSize={76} fill={C.gold} opacity={line}>{t.hypothesis}</text>
          <circle cx={hx} cy={hy} r={64 + 40 * ring} fill="none" stroke={C.gold} strokeWidth={2} opacity={ring * (1 - ring * 0.6)} />
          <text x={hx} y={hy + 150} textAnchor="middle" fontFamily={sans} fontSize={44} fill={C.paper} opacity={ring}>✓ / ✗</text>
        </svg>
      </div>
      <Beat from={quote} style={{ position: "absolute", left: 200, right: 200, top: 300, textAlign: "center" }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 96, lineHeight: 1.15, color: C.paper }}>{t.quote}</div>
        <div style={{ marginTop: 40, fontFamily: sans, fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: C.gold }}>{t.attribution}</div>
      </Beat>
    </AbsoluteFill>
  );
};

// ---- 5 · theme 2: incomplete data ---------------------------------------------------------------------------

/** A grid of data cells; `missing` decides which ones are holes (outline only). */
const DataGrid: React.FC<{ color: string; missing?: (i: number) => boolean; fill: number; filled?: number }> = ({ color, missing, fill, filled = 0 }) => {
  const cols = 9;
  const rows = 5;
  const cell = 48;
  const gap = 12;
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < cols * rows; i++) {
    const x = (i % cols) * (cell + gap);
    const y = Math.floor(i / cols) * (cell + gap);
    const hole = missing?.(i) ?? false;
    const show = interpolate(fill * cols * rows - i, [0, 1], [0, 1], clamp);
    cells.push(hole ? (
      <g key={i} opacity={show}>
        <rect x={x + 1.5} y={y + 1.5} width={cell - 3} height={cell - 3} rx={8} fill="none" stroke={C.inkDim} strokeWidth={2} strokeDasharray="6 6" />
        <rect x={x + 1.5} y={y + 1.5} width={cell - 3} height={cell - 3} rx={8} fill={C.gold} opacity={filled * 0.55} />
      </g>
    ) : <rect key={i} x={x} y={y} width={cell} height={cell} rx={8} fill={color} opacity={show * 0.85} />);
  }
  return <svg width={cols * (cell + gap) - gap} height={rows * (cell + gap) - gap}>{cells}</svg>;
};

const holes = new Set([2, 5, 7, 10, 11, 15, 19, 22, 24, 25, 29, 31, 34, 36, 38, 40, 43]);

export const Theme2: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().data;
  const at = useAt();
  const complete = at("theme2", t.cues.complete);
  const incomplete = at("theme2", t.cues.incomplete);
  const steps = t.cues.steps.map((c) => at("theme2", c));
  const skin = at("theme2", t.cues.skin);
  const fillA = interpolate(frame, [complete, complete + 40], [0, 1], clamp);
  const fillB = interpolate(frame, [incomplete, incomplete + 40], [0, 1], clamp);
  const gaps = interpolate(frame, [steps[0], steps[0] + 40], [0, 1], ease);
  const stamp = useSpring(skin, 14);
  const panel = (label: string, sub: string, color: string, from: number, grid: React.ReactNode) => (
    <Beat from={from} style={{ width: 700 }}>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 56, color: C.paper }}>{label}</div>
      <div style={{ fontFamily: sans, fontSize: 30, color, margin: "8px 0 28px", fontWeight: 500 }}>{sub}</div>
      {grid}
    </Beat>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <div style={{ position: "absolute", left: 200, right: 200, top: 100, display: "flex", justifyContent: "space-between" }}>
        {panel(t.complete, t.completeSub, C.blue, complete, <DataGrid color={C.blue} fill={fillA} />)}
        <div style={{ position: "relative" }}>
          {panel(t.incomplete, t.incompleteSub, C.gold, incomplete, <DataGrid color={C.blue} fill={fillB} missing={(i) => holes.has(i)} filled={gaps} />)}
          {frame >= skin ? (
            <div style={{ position: "absolute", right: -40, top: 120, transform: `rotate(${-8 * stamp}deg) scale(${1.6 - 0.6 * stamp})`, opacity: stamp,
              fontFamily: sans, fontWeight: 600, fontSize: 40, letterSpacing: 3, textTransform: "uppercase", color: C.gold,
              border: `4px solid ${C.gold}`, borderRadius: 12, padding: "10px 24px", background: "rgba(15,19,23,0.9)" }}>
              {t.skin}
            </div>
          ) : null}
        </div>
      </div>
      <div style={{ position: "absolute", left: 200, right: 200, top: 640, display: "flex", gap: 40 }}>
        {t.steps.map((step, i) => (
          <Beat key={step} from={steps[i]} style={{ flex: 1, borderTop: `3px solid ${C.gold}`, paddingTop: 22 }}>
            <div style={{ fontFamily: sans, fontSize: 24, letterSpacing: 5, color: C.gold }}>0{i + 1}</div>
            <div style={{ fontFamily: sans, fontSize: 38, lineHeight: 1.3, color: C.paper, fontWeight: 500, marginTop: 8 }}>{step}</div>
          </Beat>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---- 6 · theme 3: uncertainty -------------------------------------------------------------------------------

export const Theme3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().uncertainty;
  const at = useAt();
  const curve = at("theme3", t.cues.curve);
  const skills = at("theme3", t.cues.skills);
  const skill = at("theme3", t.cues.skill);
  const draw = interpolate(frame, [curve, curve + 70], [0, 1], ease);
  const peak = interpolate(frame, [curve + 70, curve + 90], [0, 1], clamp);
  // Chart box.
  const x0 = 220, x1 = 1060, y0 = 780, h = 440;
  const pts = Array.from({ length: 61 }, (_, i) => {
    const p = i / 60;
    const stress = 0.18 + 0.82 * 4 * p * (1 - p); // illustrative inverted U, highest near 50 %
    return [x0 + p * (x1 - x0), y0 - stress * h];
  });
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Eyebrow color={C.red} style={{ position: "absolute", left: 220, top: 100 }}>{t.eyebrow}</Eyebrow>
      <Beat from={curve - 20} style={{ position: "absolute", inset: 0 }}>
        <svg width={1920} height={1080}>
          <line x1={x0} y1={y0} x2={x1 + 20} y2={y0} stroke={C.line} strokeWidth={3} />
          <line x1={x0} y1={y0} x2={x0} y2={y0 - h - 40} stroke={C.line} strokeWidth={3} />
          <text x={(x0 + x1) / 2} y={y0 + 58} textAnchor="middle" fontFamily={sans} fontSize={28} fill={C.dim}>{t.axis}</text>
          <text x={x0} y={y0 + 58} textAnchor="start" fontFamily={sans} fontSize={24} fill={C.grey}>{t.none}</text>
          <text x={x1} y={y0 + 58} textAnchor="end" fontFamily={sans} fontSize={24} fill={C.grey}>{t.certain}</text>
          <text x={x0 - 24} y={y0 - h - 10} textAnchor="end" fontFamily={sans} fontSize={28} fill={C.dim}>{t.stress}</text>
          <path d={d} fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${draw} 1` }} />
          <g opacity={peak}>
            <line x1={(x0 + x1) / 2} y1={y0} x2={(x0 + x1) / 2} y2={y0 - h} stroke={C.red} strokeWidth={2} strokeDasharray="8 8" />
            <circle cx={(x0 + x1) / 2} cy={y0 - h} r={12} fill={C.red} />
            <text x={(x0 + x1) / 2} y={y0 - h - 34} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={32} fill={C.paper}>{t.peak}</text>
          </g>
        </svg>
        <div style={{ position: "absolute", left: x0, top: y0 + 86, fontFamily: sans, fontSize: 20, color: C.grey }}>{t.note}</div>
      </Beat>
      <div style={{ position: "absolute", left: 1230, top: 300, width: 560 }}>
        {t.skills.map((s, i) => (
          <Beat key={s} from={skills + i * 30} style={{ fontFamily: sans, fontSize: 42, fontWeight: 500, color: C.paper, padding: "18px 0",
            borderBottom: `2px solid ${C.line}` }}>
            {s}
          </Beat>
        ))}
        <Beat from={skill} style={{ marginTop: 44, fontFamily: serif, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: C.gold }}>{t.skill}</Beat>
      </div>
    </AbsoluteFill>
  );
};

// ---- 7 · theme 4: the centre of the curve -------------------------------------------------------------------

export const Theme4: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().curve;
  const at = useAt();
  const school = at("theme4", t.cues.school);
  const ai = at("theme4", t.cues.ai);
  const tails = at("theme4", t.cues.tails);
  const draw = interpolate(frame, [10, 80], [0, 1], ease);
  const aiFill = interpolate(frame, [ai, ai + 30], [0, 1], clamp);
  const tailGlow = interpolate(frame, [tails, tails + 30], [0, 1], clamp) * (0.75 + 0.25 * Math.sin(frame / 10));
  const listDim = interpolate(frame, [ai - 10, ai + 20], [1, 0.4], clamp);
  // Bell curve on the right.
  const x0 = 640, x1 = 1780, base = 820, h = 470;
  const mid = (x0 + x1) / 2;
  const sd = (x1 - x0) / 7.2;
  const y = (x: number) => base - h * Math.exp(-((x - mid) ** 2) / (2 * sd * sd));
  const path = (from: number, to: number) => {
    const n = 80;
    const pts = Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n);
    return `M ${from} ${base} ` + pts.map((x) => `L ${x.toFixed(1)} ${y(x).toFixed(1)}`).join(" ") + ` L ${to} ${base} Z`;
  };
  const outline = Array.from({ length: 161 }, (_, i) => x0 + ((x1 - x0) * i) / 160).map((x, i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y(x).toFixed(1)}`).join(" ");
  const c0 = mid - 1.1 * sd, c1 = mid + 1.1 * sd;
  const l1 = mid - 1.6 * sd, r1 = mid + 1.6 * sd;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Eyebrow style={{ position: "absolute", left: 140, top: 100 }}>{t.eyebrow}</Eyebrow>
      <div style={{ position: "absolute", left: 140, top: 170, width: 460, opacity: listDim }}>
        <Beat from={school - 40} style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, lineHeight: 1.15, color: C.paper, marginBottom: 26 }}>{t.school}</Beat>
        {t.schoolItems.map((s, i) => (
          <Beat key={s} from={school + i * 26} style={{ fontFamily: sans, fontSize: 34, color: C.dim, padding: "12px 0", borderBottom: `2px solid ${C.line}` }}>{s}</Beat>
        ))}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={path(c0, c1)} fill={C.blue} opacity={0.75 * aiFill} />
        <path d={path(x0, l1)} fill={C.gold} opacity={0.75 * tailGlow} />
        <path d={path(r1, x1)} fill={C.gold} opacity={0.75 * tailGlow} />
        <line x1={x0 - 20} y1={base} x2={x1 + 20} y2={base} stroke={C.line} strokeWidth={3} />
        <path d={outline} fill="none" stroke={C.paper} strokeWidth={4} pathLength={1} style={{ strokeDasharray: `${draw} 1` }} />
        <g opacity={aiFill}>
          <text x={mid} y={base - 170} textAnchor="middle" fontFamily={serif} fontWeight={700} fontSize={110} fill={C.paper}>{t.ai}</text>
          <text x={mid} y={base - 110} textAnchor="middle" fontFamily={sans} fontSize={26} fill={C.paper}>{t.aiSub}</text>
        </g>
        <g opacity={tailGlow}>
          <text x={x0 + 70} y={base + 56} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={28} fill={C.gold}>← {t.human}</text>
          <text x={x1 - 70} y={base + 56} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={28} fill={C.gold}>{t.human} →</text>
        </g>
      </svg>
      <Beat from={tails} style={{ position: "absolute", left: 640, right: 140, top: 150, textAlign: "center", fontFamily: serif, fontStyle: "italic",
        fontSize: 64, color: C.gold }}>
        {t.tails}
      </Beat>
    </AbsoluteFill>
  );
};

// ---- 8 · open questions -------------------------------------------------------------------------------------

export const Questions: React.FC = () => {
  const t = useText().questions;
  const at = useAt();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Eyebrow style={{ position: "absolute", left: 160, top: 110 }}>{t.eyebrow}</Eyebrow>
      <div style={{ position: "absolute", left: 160, right: 160, top: 230, display: "flex", gap: 48 }}>
        {t.items.map((item, i) => (
          <Beat key={item} from={at("questions", t.cues[i])} style={{ flex: 1 }}>
            <div style={{ height: 520, borderRadius: 18, padding: "40px 44px", background: C.card, border: `2px solid ${C.line}` }}>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 150, lineHeight: 1, color: C.gold }}>?</div>
              <div style={{ fontFamily: serif, fontSize: 50, lineHeight: 1.2, color: C.paper, marginTop: 40 }}>{item}</div>
            </div>
          </Beat>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---- 9 · finale ---------------------------------------------------------------------------------------------

export const Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().finale;
  const at = useAt();
  const to = at("finale", t.cues.to);
  const line = at("finale", t.cues.line);
  const arrow = interpolate(frame, [to - 20, to + 10], [0, 1], ease);
  const glow = 0.5 + 0.5 * Math.sin(frame / 14);
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, alignItems: "center" }}>
      <Beat from={20} style={{ position: "absolute", top: 190, fontFamily: serif, fontStyle: "italic", fontSize: 64, color: C.dim }}>{t.from}</Beat>
      <svg width={40} height={150} style={{ position: "absolute", top: 300, opacity: arrow }}>
        <line x1={20} y1={0} x2={20} y2={130 * arrow} stroke={C.gold} strokeWidth={4} />
        <path d="M 6 118 L 20 140 L 34 118" fill="none" stroke={C.gold} strokeWidth={4} opacity={arrow > 0.9 ? 1 : 0} />
      </svg>
      <Beat from={to} style={{ position: "absolute", top: 470, fontFamily: serif, fontWeight: 700, fontSize: 76, color: C.paper, textAlign: "center", maxWidth: 1600 }}>
        {t.to}
      </Beat>
      <Beat from={line} style={{ position: "absolute", top: 650, display: "flex", alignItems: "center", gap: 26 }}>
        <svg width={40} height={40}><circle cx={20} cy={20} r={10 + 4 * glow} fill={C.gold} /></svg>
        <span style={{ fontFamily: sans, fontSize: 40, letterSpacing: 10, textTransform: "uppercase", fontWeight: 600, color: C.gold }}>{t.line}</span>
      </Beat>
    </AbsoluteFill>
  );
};

// ---- 10 · outro ---------------------------------------------------------------------------------------------

export const Outro: React.FC = () => {
  const t = useText().outro;
  const lang = useLang();
  const small: React.CSSProperties = { fontFamily: sans, fontSize: 30, color: C.dim, marginTop: 18, textAlign: "center" };
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, justifyContent: "center", alignItems: "center" }}>
      <Beat from={6} style={{ fontFamily: serif, fontWeight: 700, fontSize: 96, color: C.paper }}>{tr(META.name, lang)}</Beat>
      <Beat from={20} style={{ ...small, marginTop: 40 }}>{t.basedOn} <span style={{ color: C.gold }}>{META.author}</span> · {t.where}</Beat>
      <Beat from={32} style={small}><em style={{ fontFamily: serif, fontSize: 32 }}>{t.note}</em></Beat>
      <Beat from={44} style={small}>
        {t.music}: {tr(MUSIC.title, lang)} · {MUSIC.composer} · {MUSIC.performer} · {tr(MUSIC.license, lang)}
      </Beat>
      <Beat from={50} style={small}>{t.voice}</Beat>
      <Beat from={60} style={{ ...small, fontSize: 24, color: C.grey, marginTop: 50 }}>{t.made}</Beat>
    </AbsoluteFill>
  );
};
