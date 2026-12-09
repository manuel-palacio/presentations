// The scenes, drawn in SVG and CSS: every diagram, emblem and figure is code, and no product logo is used.
// Facts come from SOURCE.md; words come from text.ts; a visual appears when its narration cue is reached (useAt).
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, Heading, Pop, Reveal, clamp, display, mono, pixel, ramp, sans, useAt, useLang, useSpring, useText } from "./ui";
import { MUSIC } from "./slides";
import type { Profile } from "./text";

const W = 1920;
const H = 1080;
const out3 = (x: number) => 1 - (1 - x) ** 3;
const T = (style: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: sans, color: C.text, ...style });
/** Two-digit hex alpha for a 0–1 opacity. */
const hex = (o: number) => Math.round(Math.max(0, Math.min(1, o)) * 255).toString(16).padStart(2, "0");
/** A triangle wave between 0 and 1 with the given period. */
const tri = (x: number, period: number) => { const u = ((x % period) + period) % period / period; return u < 0.5 ? u * 2 : 2 - u * 2; };

/** Each engine and tool keeps one colour through the whole presentation. */
export const ACCENT: Record<string, string> = {
  Phaser: "#A3E635", PixiJS: "#E879F9", "three.js": "#60A5FA", Godot: "#22D3EE", Unity: "#FB923C", Unreal: "#FDE68A",
  Blender: "#F59E0B", Tripo: "#34D399", Magnific: "#C084FC", pixelfx: "#F472B6", ElevenLabs: "#FCA5A5", "ACE-Step": "#2DD4BF",
  CC0: "#94A3B8",
  GameMaker: "#4ADE80", Defold: "#F97316", Construct: "#38BDF8", "Babylon.js": "#F472B6", PlayCanvas: "#FB923C", Bevy: "#E5E7EB",
  Aseprite: "#A78BFA", Krita: "#60A5FA", "Tiled · LDtk": "#A3E635", "Substance Painter": "#F87171", Mixamo: "#FBBF24",
  Kenney: "#34D399", sfxr: "#F0ABFC", Suno: "#FDE68A",
};
const accentOf = (name: string) => ACCENT[name] ?? C.text;

// ---- 3D helpers: rotate and project points for the wireframe emblems ----------------------------------------

type V3 = [number, number, number];
const rotY = ([x, y, z]: V3, a: number): V3 => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rotX = ([x, y, z]: V3, a: number): V3 => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const project = ([x, y, z]: V3, cx: number, cy: number, scale: number, dist = 5): [number, number, number] => {
  const k = dist / (dist + z);
  return [cx + x * scale * k, cy + y * scale * k, z];
};
const CUBE_V: V3[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const CUBE_E: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
const CUBE_F: number[][] = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]];

/** A cube (wire or shaded) turning slowly. */
const Cube: React.FC<{ cx: number; cy: number; size: number; t: number; color: string; filled?: boolean; tilt?: number }> = ({
  cx, cy, size, t, color, filled, tilt = -0.5,
}) => {
  const pts = CUBE_V.map((v) => project(rotX(rotY(v, t), tilt), cx, cy, size));
  if (!filled) {
    return (
      <g>
        {CUBE_E.map(([a, b], i) => (
          <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={color} strokeWidth={3} strokeLinecap="round"
            opacity={0.55 + 0.45 * (1 - (pts[a][2] + pts[b][2] + 2) / 4)} />
        ))}
        {pts.map((p, i) => <rect key={i} x={p[0] - 5} y={p[1] - 5} width={10} height={10} fill={color} />)}
      </g>
    );
  }
  const faces = CUBE_F.map((f) => ({ f, z: f.reduce((s, i) => s + pts[i][2], 0) / 4 })).sort((a, b) => b.z - a.z);
  return (
    <g>
      {faces.map(({ f, z }, i) => (
        <polygon key={i} points={f.map((k) => `${pts[k][0]},${pts[k][1]}`).join(" ")} fill={color} fillOpacity={0.18 + 0.5 * (1 - (z + 1.5) / 3)}
          stroke={color} strokeWidth={2} strokeLinejoin="round" />
      ))}
    </g>
  );
};

// ---- The emblems: one small animated picture per engine and tool ---------------------------------------------
// Each draws into a 780 × 560 box.

const EW = 780;
const EH = 560;

/** Phaser: a little breakout game plays itself. */
const PhaserEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const bx = 60 + tri(f * 7.3, 1320) * 660;
  const by = 200 + tri(f * 6.1, 560) * 270;
  const px = Math.max(110, Math.min(670, bx));
  const cols = 10, rows = 4, bw = 62, bh = 26;
  return (
    <svg width={EW} height={EH}>
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols), k = i % cols;
        const gone = random(`brick${i}`) * 1400 + 40; // about half are still standing at the end
        const o = 1 - ramp(f, gone, gone + 8);
        return o > 0 ? <rect key={i} x={30 + k * (bw + 10)} y={50 + r * (bh + 10)} width={bw} height={bh} rx={3}
          fill={[c, "#FDE047", "#FB923C", "#F472B6"][r]} opacity={o * 0.9} transform={o < 1 ? `translate(0 ${(1 - o) * 20})` : undefined} /> : null;
      })}
      <rect x={px - 70} y={500} width={140} height={18} rx={9} fill={C.text} />
      <rect x={bx - 11} y={by - 11} width={22} height={22} fill="#fff" />
      <rect x={bx - 22} y={by - 22} width={44} height={44} fill={c} opacity={0.18} />
    </svg>
  );
};

/** PixiJS: a neon laser bouncing off mirrors, with bloom. */
const PIXI_PATH: [number, number][] = [[40, 120], [300, 120], [300, 420], [560, 420], [560, 180], [720, 180], [720, 470]];
const PixiEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const cycle = f % 240;
  const total = PIXI_PATH.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - PIXI_PATH[i][0], p[1] - PIXI_PATH[i][1]), 0);
  const p = interpolate(cycle, [0, 120, 200, 240], [0, 1, 1, 0], clamp);
  const d = `M ${PIXI_PATH.map((q) => q.join(" ")).join(" L ")}`;
  const done = p >= 1 ? 1 : 0;
  return (
    <svg width={EW} height={EH}>
      <defs><filter id="bloom"><feGaussianBlur stdDeviation={9} /></filter></defs>
      {Array.from({ length: 8 * 6 }, (_, i) => (
        <rect key={i} x={20 + (i % 8) * 94} y={30 + Math.floor(i / 8) * 86} width={90} height={82} fill="none" stroke={C.grid} strokeWidth={2} />
      ))}
      <path d={d} fill="none" stroke={c} strokeWidth={22} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} filter="url(#bloom)" opacity={0.8} />
      <path d={d} fill="none" stroke="#fff" strokeWidth={5} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
      {PIXI_PATH.slice(1, -1).map(([x, y], i) => (
        <rect key={i} x={x - 26} y={y - 5} width={52} height={10} fill={C.text} transform={`rotate(${i % 2 ? -45 : 45} ${x} ${y})`} />
      ))}
      <rect x={20} y={100} width={36} height={40} fill={c} />
      <circle cx={720} cy={490} r={26} fill="none" stroke={c} strokeWidth={6} />
      <circle cx={720} cy={490} r={60} fill={c} opacity={0.35 * done} filter="url(#bloom)" />
      <text x={EW - 24} y={40} textAnchor="end" style={{ fontFamily: mono, fontSize: 20, fill: C.faint }}>{Math.round(total)} px · 60 fps</text>
    </svg>
  );
};

/** three.js: a wire cube over a perspective floor. */
const ThreeEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const t = f / 45;
  const floor: React.ReactNode[] = [];
  for (let i = -6; i <= 6; i++) {
    const a = project(rotX([i * 0.6, 1.4, -1.5], 0.55), 390, 200, 150, 4);
    const b = project(rotX([i * 0.6, 1.4, 4], 0.55), 390, 200, 150, 4);
    floor.push(<line key={`x${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeOpacity={0.25} strokeWidth={2} />);
  }
  for (let j = 0; j <= 8; j++) {
    const a = project(rotX([-3.6, 1.4, -1.5 + j * 0.7], 0.55), 390, 200, 150, 4);
    const b = project(rotX([3.6, 1.4, -1.5 + j * 0.7], 0.55), 390, 200, 150, 4);
    floor.push(<line key={`z${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeOpacity={0.25} strokeWidth={2} />);
  }
  return (
    <svg width={EW} height={EH}>
      {floor}
      <Cube cx={390} cy={250 + 10 * Math.sin(f / 20)} size={105} t={t} color={c} />
      <text x={24} y={EH - 24} style={{ fontFamily: mono, fontSize: 22, fill: C.faint }}>renderer.render(scene, camera)</text>
    </svg>
  );
};

/** Godot: an editor window: scene tree, viewport, inspector, play button. */
const GodotEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const nodes = ["World", "  Camera3D", "  Player", "    Sprite", "  Light", "  UI"];
  const sel = Math.floor(f / 45) % nodes.length;
  return (
    <svg width={EW} height={EH}>
      <rect x={0} y={0} width={210} height={EH} fill="rgba(255,255,255,0.03)" />
      {nodes.map((n, i) => (
        <g key={i}>
          {i === sel ? <rect x={6} y={34 + i * 44} width={198} height={36} rx={6} fill={c} opacity={0.22} /> : null}
          <text x={18} y={59 + i * 44} style={{ fontFamily: mono, fontSize: 20, fill: i === sel ? C.text : C.dim, whiteSpace: "pre" }}>{n}</text>
        </g>
      ))}
      <rect x={222} y={10} width={336} height={EH - 20} rx={8} fill="rgba(0,0,0,0.25)" stroke={C.line} />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={222} x2={558} y1={60 + i * 70} y2={60 + i * 70} stroke={C.grid} strokeWidth={2} />
      ))}
      <Cube cx={390} cy={270} size={80} t={f / 50} color={c} filled />
      <rect x={260} y={420} width={48} height={48} fill="#FDE047" opacity={0.85} transform={`translate(${tri(f, 120) * 200} 0)`} />
      <text x={240} y={42} style={{ fontFamily: mono, fontSize: 18, fill: C.faint }}>2D · 3D</text>
      <polygon points="520,26 520,50 540,38" fill={c} />
      <rect x={570} y={0} width={210} height={EH} fill="rgba(255,255,255,0.03)" />
      {["position", "rotation", "scale", "speed"].map((k, i) => {
        const v = 0.3 + 0.6 * tri(f + i * 37, 160 + i * 40);
        return (
          <g key={k}>
            <text x={584} y={58 + i * 74} style={{ fontFamily: mono, fontSize: 18, fill: C.dim }}>{k}</text>
            <rect x={584} y={70 + i * 74} width={180} height={10} rx={5} fill={C.line} />
            <rect x={584} y={70 + i * 74} width={180 * v} height={10} rx={5} fill={c} />
          </g>
        );
      })}
    </svg>
  );
};

/** Unity: one project builds to phone, console and desktop; an asset store fills up beside it. */
const UnityEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const targets = [
    { x: 620, y: 110, w: 70, h: 120, r: 14 }, // phone
    { x: 590, y: 280, w: 140, h: 70, r: 34 }, // gamepad
    { x: 580, y: 420, w: 160, h: 100, r: 6 }, // monitor
  ];
  return (
    <svg width={EW} height={EH}>
      {Array.from({ length: 9 }, (_, i) => {
        const p = ramp(f, 10 + i * 8, 24 + i * 8);
        return <rect key={i} x={40 + (i % 3) * 78} y={150 + Math.floor(i / 3) * 78} width={66 * p} height={66 * p} rx={8}
          fill={[c, "#60A5FA", "#A3E635", "#F472B6"][i % 4]} opacity={0.6} />;
      })}
      <text x={40} y={130} style={{ fontFamily: mono, fontSize: 20, fill: C.faint }}>assets</text>
      <Cube cx={390} cy={300} size={60} t={f / 60} color={c} filled />
      {targets.map((tg, i) => {
        const lit = tri(f + i * 40, 120);
        const sx = 450, sy = 300, ex = tg.x - 12, ey = tg.y + tg.h / 2;
        const u = ((f + i * 30) % 60) / 60;
        return (
          <g key={i}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={c} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="8 10" />
            <rect x={sx + (ex - sx) * u - 5} y={sy + (ey - sy) * u - 5} width={10} height={10} fill={c} />
            <rect x={tg.x} y={tg.y} width={tg.w} height={tg.h} rx={tg.r} fill={c} fillOpacity={0.08 + 0.25 * lit} stroke={C.text} strokeWidth={3} />
          </g>
        );
      })}
    </svg>
  );
};

/** Unreal: a sun moves, rays bounce off a shaded sphere and the floor, the shadow follows. */
const UnrealEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const a = -Math.PI * (0.2 + 0.6 * tri(f, 360));
  const sun = { x: 390 + 330 * Math.cos(a), y: 330 + 280 * Math.sin(a) };
  const ball = { x: 390, y: 330, r: 95 };
  const dx = ball.x - sun.x, dy = ball.y - sun.y, len = Math.hypot(dx, dy);
  const lx = -dx / len, ly = -dy / len;
  const shadowX = ball.x + (dx / Math.max(80, -dy + 200)) * 160;
  return (
    <svg width={EW} height={EH}>
      <defs>
        <radialGradient id="ball" cx={0.5 + lx * 0.32} cy={0.5 + ly * 0.32} r={0.75}>
          <stop offset="0" stopColor="#fff" /><stop offset="0.35" stopColor={c} /><stop offset="1" stopColor="#1a1530" />
        </radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation={12} /></filter>
      </defs>
      <rect x={0} y={440} width={EW} height={EH - 440} fill="rgba(255,255,255,0.04)" />
      <ellipse cx={shadowX} cy={452} rx={110} ry={20} fill="#000" opacity={0.55} filter="url(#soft)" />
      {Array.from({ length: 7 }, (_, i) => {
        const tx = ball.x + (i - 3) * 26, ty = ball.y - ball.r * 0.4 + Math.abs(i - 3) * 14;
        const bx = tx + (tx - sun.x) * 0.5, by = 440;
        return (
          <g key={i} opacity={0.5}>
            <line x1={sun.x} y1={sun.y} x2={tx} y2={ty} stroke={c} strokeWidth={2} />
            <line x1={tx} y1={ty} x2={bx} y2={by} stroke={c} strokeWidth={1.5} strokeDasharray="6 8" />
          </g>
        );
      })}
      <circle cx={ball.x} cy={ball.y} r={ball.r} fill="url(#ball)" />
      <circle cx={sun.x} cy={sun.y} r={60} fill={c} opacity={0.4} filter="url(#soft)" />
      <circle cx={sun.x} cy={sun.y} r={24} fill="#fff" />
    </svg>
  );
};

/** Blender: a wire sphere, its vertices, and the Python that drives it without a window. */
const BLENDER_CODE = ["import bpy", "bpy.ops.mesh.primitive_uv_sphere_add()", "bpy.ops.object.bake(type='COMBINED')", "bpy.ops.export_scene.gltf(filepath='arch.glb')"];
const BlenderEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const t = f / 70;
  const lines: React.ReactNode[] = [];
  const P = (lat: number, lon: number) => project(rotX(rotY([Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)], t), -0.4), 390, 200, 150);
  for (let i = 1; i < 8; i++) {
    const lat = -Math.PI / 2 + (i * Math.PI) / 8;
    const pts = Array.from({ length: 25 }, (_, k) => P(lat, (k / 24) * Math.PI * 2));
    lines.push(<polyline key={`a${i}`} points={pts.map((p) => `${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.dim} strokeWidth={1.5} />);
  }
  for (let k = 0; k < 12; k++) {
    const lon = (k / 12) * Math.PI * 2;
    const pts = Array.from({ length: 17 }, (_, i) => P(-Math.PI / 2 + (i * Math.PI) / 16, lon));
    lines.push(<polyline key={`b${k}`} points={pts.map((p) => `${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.dim} strokeWidth={1.5} />);
  }
  const verts: React.ReactNode[] = [];
  for (let i = 1; i < 8; i++) for (let k = 0; k < 12; k++) {
    const p = P(-Math.PI / 2 + (i * Math.PI) / 8, (k / 12) * Math.PI * 2);
    if (p[2] < 0.2) verts.push(<rect key={`${i}-${k}`} x={p[0] - 4} y={p[1] - 4} width={8} height={8} fill={c} />);
  }
  const typed = Math.floor(f * 1.1);
  let left = typed;
  return (
    <svg width={EW} height={EH}>
      {lines}{verts}
      <rect x={20} y={380} width={EW - 40} height={160} rx={10} fill="rgba(0,0,0,0.35)" stroke={C.line} />
      {BLENDER_CODE.map((line, i) => {
        const n = Math.max(0, Math.min(line.length, left));
        left -= line.length + 6;
        return <text key={i} x={40} y={418 + i * 34} style={{ fontFamily: mono, fontSize: 20, fill: i === 0 ? c : C.text, whiteSpace: "pre" }}>{line.slice(0, n)}</text>;
      })}
    </svg>
  );
};

/** Tripo: a prompt; scattered points gather into a chest; faces fill in. */
const CHEST: V3[] = [[-1.4, 0, -0.8], [1.4, 0, -0.8], [1.4, 0, 0.8], [-1.4, 0, 0.8], [-1.4, -1, -0.8], [1.4, -1, -0.8], [1.4, -1, 0.8], [-1.4, -1, 0.8]];
const TripoEmblem: React.FC<{ f: number; c: string; prompt: string }> = ({ f, c, prompt }) => {
  const typed = prompt.slice(0, Math.floor(f * 0.9));
  const gather = interpolate(f, [40, 120], [0, 1], { ...clamp, easing: out3 });
  const fill = ramp(f, 120, 160);
  const t = f / 80;
  const pts = CHEST.map((v) => project(rotX(rotY(v, t), -0.45), 390, 340, 120));
  const dots = Array.from({ length: 120 }, (_, i) => {
    const e = CUBE_E[i % CUBE_E.length];
    const u = random(`u${i}`);
    const tx = pts[e[0]][0] + (pts[e[1]][0] - pts[e[0]][0]) * u, ty = pts[e[0]][1] + (pts[e[1]][1] - pts[e[0]][1]) * u;
    const sx = random(`sx${i}`) * EW, sy = 140 + random(`sy${i}`) * 400;
    return <rect key={i} x={sx + (tx - sx) * gather - 3} y={sy + (ty - sy) * gather - 3} width={6} height={6} fill={c} opacity={0.8 * (1 - fill * 0.7)} />;
  });
  const lid = project(rotX(rotY([0, -1.45, 0], t), -0.45), 390, 340, 120);
  return (
    <svg width={EW} height={EH}>
      <rect x={30} y={24} width={EW - 60} height={64} rx={32} fill="rgba(255,255,255,0.05)" stroke={C.line} />
      <text x={64} y={66} style={{ fontFamily: mono, fontSize: 24, fill: C.text }}>{typed}<tspan fill={c}>{f % 30 < 15 ? "▍" : " "}</tspan></text>
      <g opacity={fill}>
        {CUBE_F.map((face, i) => (
          <polygon key={i} points={face.map((k) => `${pts[k][0]},${pts[k][1]}`).join(" ")} fill="#8B5A2B" fillOpacity={0.35} stroke={c} strokeWidth={2} />
        ))}
        <ellipse cx={lid[0]} cy={lid[1] + 26} rx={170} ry={46} fill="#A0692F" fillOpacity={0.45} stroke={c} strokeWidth={2} />
        <rect x={pts[0][0] / 2 + pts[2][0] / 2 - 12} y={pts[0][1] / 2 + pts[2][1] / 2 - 60} width={24} height={30} fill="#FDE047" />
      </g>
      {dots}
    </svg>
  );
};

/** Magnific: a scanline sweeps over a blocky picture and leaves a sharp one behind. */
const scene = (x: number, y: number) => {
  // a sunset over two ridges, as a colour function of (x, y) in 0–1
  const sky = [Math.round(40 + 180 * y), Math.round(30 + 60 * y), Math.round(90 + 40 * (1 - y))];
  const sun = Math.hypot(x - 0.62, y - 0.52) < 0.12;
  const ridge1 = y > 0.62 + 0.08 * Math.sin(x * 9);
  const ridge2 = y > 0.74 + 0.06 * Math.sin(x * 5 + 1);
  if (ridge2) return "#1b1535";
  if (ridge1) return "#3b2a5c";
  if (sun) return "#FDE68A";
  return `rgb(${sky.join(",")})`;
};
const MagnificEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const scan = tri(f, 300);
  const bw = 52, cols = Math.ceil(700 / bw), rows = Math.ceil(470 / bw);
  const ox = 40, oy = 40, w = 700, h = 470;
  const factor = Math.round(1 + 15 * scan);
  return (
    <svg width={EW} height={EH}>
      <defs>
        <clipPath id="sharp"><rect x={ox} y={oy} width={w * scan} height={h} /></clipPath>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgb(40,30,130)" /><stop offset="1" stopColor="rgb(220,90,90)" /></linearGradient>
      </defs>
      {Array.from({ length: cols * rows }, (_, i) => {
        const k = i % cols, r = Math.floor(i / cols);
        return <rect key={i} x={ox + k * bw} y={oy + r * bw} width={Math.min(bw, w - k * bw)} height={Math.min(bw, h - r * bw)}
          fill={scene((k + 0.5) / cols, (r + 0.5) / rows)} />;
      })}
      <g clipPath="url(#sharp)">
        <rect x={ox} y={oy} width={w} height={h} fill="url(#sky)" />
        <circle cx={ox + 0.62 * w} cy={oy + 0.52 * h} r={0.12 * h * 1.1} fill="#FDE68A" />
        <path d={`M ${ox} ${oy + h} ${Array.from({ length: 41 }, (_, i) => `L ${ox + (i / 40) * w} ${oy + (0.62 + 0.08 * Math.sin((i / 40) * 9)) * h}`).join(" ")} L ${ox + w} ${oy + h} Z`} fill="#3b2a5c" />
        <path d={`M ${ox} ${oy + h} ${Array.from({ length: 41 }, (_, i) => `L ${ox + (i / 40) * w} ${oy + (0.74 + 0.06 * Math.sin((i / 40) * 5 + 1)) * h}`).join(" ")} L ${ox + w} ${oy + h} Z`} fill="#1b1535" />
      </g>
      <line x1={ox + w * scan} x2={ox + w * scan} y1={oy - 10} y2={oy + h + 10} stroke={c} strokeWidth={4} />
      <rect x={ox + w * scan - 30} y={oy} width={60} height={h} fill={c} opacity={0.12} />
      <text x={EW - 40} y={EH - 20} textAnchor="end" style={{ fontFamily: mono, fontSize: 26, fill: c }}>×{factor}</text>
    </svg>
  );
};

/** pixelfx: chunky pixel bursts and a pixel fire, on a coarse grid. */
const PixelfxEmblem: React.FC<{ f: number; c: string }> = ({ f, c }) => {
  const G = 14; // pixel size
  const ramp4 = ["#3b0a45", "#9d174d", c, "#FDE68A", "#ffffff"];
  const cells: React.ReactNode[] = [];
  for (let b = 0; b < 4; b++) {
    const period = 70, start = b * 17;
    const age = ((f - start) % period + period) % period;
    const cycle = Math.floor((f - start) / period);
    const ox = 120 + random(`bx${b}-${cycle}`) * 540, oy = 100 + random(`by${b}-${cycle}`) * 220;
    for (let i = 0; i < 26; i++) {
      const a = random(`a${b}${i}`) * Math.PI * 2, sp = 2 + random(`s${b}${i}`) * 5;
      const x = ox + Math.cos(a) * sp * age, y = oy + Math.sin(a) * sp * age + 0.04 * age * age;
      const life = 1 - age / period;
      if (life <= 0.05) continue;
      cells.push(<rect key={`${b}-${i}`} x={Math.round(x / G) * G} y={Math.round(y / G) * G} width={G} height={G} fill={ramp4[Math.min(4, Math.floor(life * 5))]} />);
    }
  }
  for (let k = 0; k < 18; k++) {
    const hgt = 4 + Math.round(4 * random(`fh${k}`) + 3 * Math.sin(f / 5 + k));
    for (let j = 0; j < hgt; j++) {
      const shade = Math.min(4, Math.floor((1 - j / hgt) * 4.9));
      cells.push(<rect key={`f${k}-${j}`} x={260 + k * G} y={EH - 40 - j * G} width={G} height={G} fill={ramp4[shade]} />);
    }
  }
  return <svg width={EW} height={EH} shapeRendering="crispEdges">{cells}</svg>;
};

/** ElevenLabs: a prompt becomes a waveform, a playhead runs over it. */
const ElevenEmblem: React.FC<{ f: number; c: string; prompt: string }> = ({ f, c, prompt }) => {
  const typed = prompt.slice(0, Math.floor(f * 0.9));
  const grow = ramp(f, 50, 110);
  const head = ((f - 110) % 150 + 150) % 150 / 150;
  const bars = 72;
  return (
    <svg width={EW} height={EH}>
      <rect x={30} y={24} width={EW - 60} height={64} rx={32} fill="rgba(255,255,255,0.05)" stroke={C.line} />
      <text x={64} y={66} style={{ fontFamily: mono, fontSize: 24, fill: C.text }}>{typed}<tspan fill={c}>{f % 30 < 15 ? "▍" : " "}</tspan></text>
      {Array.from({ length: bars }, (_, i) => {
        const env = Math.exp(-(((i % 18) - 3) ** 2) / 18) * 0.9 + 0.1; // four footsteps
        const h = (40 + 200 * env * (0.5 + 0.5 * random(`w${i}`))) * (i / bars < grow ? 1 : 0);
        const played = f > 110 && i / bars < head;
        return <rect key={i} x={40 + i * 9.8} y={300 - h / 2} width={6} height={h} rx={3} fill={played ? c : C.dim} />;
      })}
      {f > 110 ? <line x1={40 + head * bars * 9.8} x2={40 + head * bars * 9.8} y1={150} y2={450} stroke="#fff" strokeWidth={3} /> : null}
      <text x={40} y={EH - 30} style={{ fontFamily: mono, fontSize: 22, fill: C.faint }}>sfx_footsteps.mp3 · 2.4 s</text>
    </svg>
  );
};

/** ACE-Step: three takes of the same cue; one gets the check mark. */
const AceEmblem: React.FC<{ f: number; c: string; chosen: number; label: string }> = ({ f, c, chosen, label }) => (
  <svg width={EW} height={EH}>
    <text x={40} y={60} style={{ fontFamily: mono, fontSize: 24, fill: C.text }}>{label}</text>
    {[0, 1, 2].map((k) => {
      const y = 110 + k * 145;
      const pick = k === 1 ? ramp(f, chosen, chosen + 14) : 0;
      return (
        <g key={k} opacity={ramp(f, 10 + k * 12, 26 + k * 12)}>
          <rect x={30} y={y} width={EW - 60} height={120} rx={14} fill={c} fillOpacity={0.05 + 0.14 * pick} stroke={pick > 0.5 ? c : C.line} strokeWidth={pick > 0.5 ? 3 : 1.5} />
          <text x={56} y={y + 70} style={{ fontFamily: pixel, fontSize: 24, fill: C.dim }}>{`#${k + 1}`}</text>
          {Array.from({ length: 52 }, (_, i) => {
            const v = 0.25 + 0.75 * Math.abs(Math.sin(i * (0.37 + k * 0.11) + f / 9 + k)) * (0.6 + 0.4 * random(`ace${k}${i}`));
            return <rect key={i} x={140 + i * 10.6} y={y + 60 - 44 * v} width={6} height={88 * v} rx={3} fill={k === 1 && pick > 0.5 ? c : C.dim} />;
          })}
          {k === 1 ? <path d={`M ${EW - 90} ${y + 60} l 16 16 l 30 -34`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round"
            pathLength={1} strokeDasharray="1" strokeDashoffset={1 - pick} /> : null}
        </g>
      );
    })}
  </svg>
);

// ---- The profile card: emblem on the left, facts on the right ------------------------------------------------

const RowIcon: React.FC<{ kind: "use" | "skip" | "how" }> = ({ kind }) => {
  const color = kind === "use" ? C.use : kind === "skip" ? C.skip : C.how;
  return (
    <svg width={46} height={46} style={{ flex: "none", marginTop: 2 }}>
      <circle cx={23} cy={23} r={21} fill={color} fillOpacity={0.16} stroke={color} strokeWidth={2.5} />
      {kind === "use" ? <path d="M 13 24 l 7 7 l 13 -15" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {kind === "skip" ? <path d="M 15 15 L 31 31 M 31 15 L 15 31" stroke={color} strokeWidth={4} strokeLinecap="round" /> : null}
      {kind === "how" ? <path d="M 13 23 H 31 M 24 16 L 31 23 L 24 30" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};

type ProfileKey = "phaser" | "pixi" | "three" | "godot" | "unity" | "unreal" | "blender" | "tripo" | "magnific" | "pixelfx" | "elevenlabs" | "acestep";

const ProfileScene: React.FC<{ id: ProfileKey; emblem: (f: number, c: string) => React.ReactNode }> = ({ id, emblem }) => {
  const frame = useCurrentFrame();
  const at = useAt();
  const text = useText();
  const p = text[id] as Profile;
  const c = accentOf(p.name);
  const panelIn = interpolate(frame, [0, 26], [0, 1], { ...clamp, easing: out3 });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 100, top: 190, width: EW, height: EH + 56, borderRadius: 26, overflow: "hidden",
        background: "rgba(22,19,46,0.82)", border: `1.5px solid ${C.line}`, boxShadow: `0 30px 80px rgba(0,0,0,0.45), 0 0 80px ${c}22`,
        opacity: panelIn, transform: `translateY(${(1 - panelIn) * 40}px) scale(${0.96 + 0.04 * panelIn})` }}>
        <div style={{ height: 56, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", borderBottom: `1px solid ${C.line}` }}>
          {["#FB7185", "#FBBF24", "#4ADE80"].map((col) => <div key={col} style={{ width: 14, height: 14, borderRadius: 7, background: col, opacity: 0.8 }} />)}
          <div style={{ fontFamily: pixel, fontSize: 20, color: c, marginLeft: 14 }}>{p.name.toLowerCase()}</div>
        </div>
        {emblem(frame, c)}
      </div>
      <div style={{ position: "absolute", left: 980, top: p.good ? 110 : 150, width: 840 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: ramp(frame, 4, 20) }}>
          <div style={{ width: 48 * ramp(frame, 0, 20), height: 4, background: c, boxShadow: `0 0 14px ${c}` }} />
          <div style={T({ fontSize: 23, letterSpacing: 5, textTransform: "uppercase", fontWeight: 600, color: c })}>{p.eyebrow}</div>
        </div>
        <div style={{ fontFamily: display, fontSize: p.good ? 108 : 124, fontWeight: 700, letterSpacing: -3, lineHeight: 1.08, color: C.text, textShadow: `0 0 50px ${c}55` }}>
          <Reveal text={p.name} delay={6} stagger={5} />
        </div>
        <div style={T({ fontSize: 35, color: C.dim, opacity: ramp(frame, 18, 34), marginTop: 2 })}>{p.line}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
          {p.chips.map((chip, i) => {
            const q = ramp(frame, 26 + i * 5, 38 + i * 5);
            return (
              <div key={chip} style={T({ fontSize: 23, fontWeight: 500, padding: "6px 18px", borderRadius: 999, border: `1.5px solid ${c}88`,
                background: `${c}14`, opacity: q, transform: `translateY(${(1 - q) * 12}px)` })}>{chip}</div>
            );
          })}
        </div>
        {p.good ? (() => {
          const from = at(id, p.good.cue);
          const q = interpolate(frame, [from, from + 18], [0, 1], { ...clamp, easing: out3 });
          return (
            <div style={{ marginTop: 24, padding: "14px 22px", borderRadius: 16, background: `${c}18`, borderLeft: `5px solid ${c}`,
              opacity: q, transform: `translateY(${(1 - q) * 16}px)` }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <span style={{ fontFamily: pixel, fontSize: 19, color: c, textTransform: "uppercase", flex: "none" }}>{text.goodFor}</span>
                <span style={T({ fontSize: 29, fontWeight: 600, lineHeight: 1.25 })}>{p.good.text}</span>
              </div>
              {p.good.examples ? <div style={T({ fontSize: 23, color: C.dim, marginTop: 6, fontStyle: "italic" })}>{text.eg} {p.good.examples}</div> : null}
            </div>
          );
        })() : null}
        <div style={{ marginTop: p.good ? 22 : 30, display: "flex", flexDirection: "column", gap: p.good ? 12 : 18 }}>
          {p.rows.map((row) => {
            const from = at(id, row.cue);
            const q = interpolate(frame, [from, from + 16], [0, 1], { ...clamp, easing: out3 });
            return (
              <div key={row.text} style={{ display: "flex", gap: 18, alignItems: "flex-start", opacity: q, transform: `translateX(${(1 - q) * 30}px)` }}>
                <RowIcon kind={row.kind} />
                <div style={T({ fontSize: p.good ? 30 : 33, lineHeight: 1.28, fontWeight: 500 })}>{row.text}</div>
              </div>
            );
          })}
        </div>
        {p.games ? (
          <Pop from={at(id, p.games.cue)} style={{ marginTop: p.good ? 20 : 30, display: "inline-flex", alignItems: "center", gap: 18, padding: "12px 24px",
            borderRadius: 14, border: `1.5px dashed ${c}`, transformOrigin: "left center" }}>
            <span style={{ fontFamily: pixel, fontSize: 20, color: c, textTransform: "uppercase" }}>{p.games.label}</span>
            <span style={T({ fontSize: 30, fontWeight: 600 })}>{p.games.text}</span>
          </Pop>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const Phaser: React.FC = () => <ProfileScene id="phaser" emblem={(f, c) => <PhaserEmblem f={f} c={c} />} />;
export const Pixi: React.FC = () => <ProfileScene id="pixi" emblem={(f, c) => <PixiEmblem f={f} c={c} />} />;
export const Three: React.FC = () => <ProfileScene id="three" emblem={(f, c) => <ThreeEmblem f={f} c={c} />} />;
export const Godot: React.FC = () => <ProfileScene id="godot" emblem={(f, c) => <GodotEmblem f={f} c={c} />} />;
export const Unity: React.FC = () => <ProfileScene id="unity" emblem={(f, c) => <UnityEmblem f={f} c={c} />} />;
export const Unreal: React.FC = () => <ProfileScene id="unreal" emblem={(f, c) => <UnrealEmblem f={f} c={c} />} />;
export const Blender: React.FC = () => <ProfileScene id="blender" emblem={(f, c) => <BlenderEmblem f={f} c={c} />} />;
export const Tripo: React.FC = () => {
  const lang = useLang();
  return <ProfileScene id="tripo" emblem={(f, c) => <TripoEmblem f={f} c={c} prompt={lang === "es" ? "un cofre del tesoro de madera" : "a wooden treasure chest"} />} />;
};
export const Magnific: React.FC = () => <ProfileScene id="magnific" emblem={(f, c) => <MagnificEmblem f={f} c={c} />} />;
export const Pixelfx: React.FC = () => <ProfileScene id="pixelfx" emblem={(f, c) => <PixelfxEmblem f={f} c={c} />} />;
export const Eleven: React.FC = () => {
  const lang = useLang();
  return <ProfileScene id="elevenlabs" emblem={(f, c) => <ElevenEmblem f={f} c={c} prompt={lang === "es" ? "pasos sobre piedra mojada" : "footsteps on wet stone"} />} />;
};
export const AceStep: React.FC = () => {
  const at = useAt();
  const lang = useLang();
  const chosen = at("acestep", lang === "es" ? "elige de oído" : "choose by ear");
  return <ProfileScene id="acestep" emblem={(f, c) => <AceEmblem f={f} c={c} chosen={chosen} label={lang === "es" ? "laúd · 96 bpm · re menor" : "lute · 96 bpm · D minor"} />} />;
};

// ---- Shorter mentions: a grid of cards, each appearing when the narration names it ---------------------------

type GridCard = { name: string; tag: string; line: string; cue: string; good?: string };

const GridScene: React.FC<{ id: "moreengines" | "moretools"; cols: number; color: string }> = ({ id, cols, color }) => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText()[id] as { eyebrow: string; title: string; cards: GridCard[] };
  const gap = 30;
  const width = (1680 - gap * (cols - 1)) / cols;
  const rows = Math.ceil(t.cards.length / cols);
  const height = t.cards.some((c) => c.good) ? 300 : rows > 1 ? 270 : 320;
  return (
    <AbsoluteFill>
      <Heading eyebrow={t.eyebrow} title={t.title} color={color} />
      {t.cards.map((card, i) => {
        const from = at(id, card.cue);
        const q = interpolate(frame, [from, from + 16], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 4 });
        const col = accentOf(card.name);
        return (
          <div key={card.name} style={{ position: "absolute", left: 120 + (i % cols) * (width + gap), top: (t.cards.some((c) => c.good) ? 240 : 270) + Math.floor(i / cols) * (height + gap),
            width, height, borderRadius: 22, padding: "26px 30px", background: "rgba(22,19,46,0.88)", border: `1.5px solid ${col}66`,
            boxShadow: `0 0 ${40 * q}px ${col}22`, opacity: q, transform: `translateY(${(1 - q) * 40}px) scale(${0.94 + 0.06 * q})` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 18, height: 18, background: col, transform: "rotate(45deg)", flex: "none" }} />
              <div style={{ fontFamily: display, fontSize: cols > 3 ? 33 : 46, fontWeight: 700, color: C.text, whiteSpace: "nowrap" }}>{card.name}</div>
            </div>
            <div style={T({ fontSize: 20, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, color: col, marginTop: 14 })}>{card.tag}</div>
            <div style={T({ fontSize: cols > 3 ? 26 : 27, color: C.dim, marginTop: 12, lineHeight: 1.3 })}>{card.line}</div>
            {card.good ? <div style={T({ fontSize: 25, color: C.text, fontWeight: 600, marginTop: 10, lineHeight: 1.28 })}>{card.good}</div> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const MoreEngines: React.FC = () => <GridScene id="moreengines" cols={3} color={C.engine} />;
export const MoreTools: React.FC = () => <GridScene id="moretools" cols={4} color={C.tool} />;

// ---- Title -------------------------------------------------------------------------------------------------

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().intro;
  const gather = interpolate(frame, [6, 70], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const title = interpolate(frame, [52, 92], [0, 1], { ...clamp, easing: out3 });
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={0.5 * ramp(frame, 0, 30)}>
          <Cube cx={W / 2} cy={H / 2 - 40} size={260} t={frame / 90} color={C.engine} />
        </g>
        {Array.from({ length: 90 }, (_, i) => {
          const sx = random(`ix${i}`) * W, sy = random(`iy${i}`) * H;
          const tx = W / 2 - 540 + (i % 30) * 37, ty = H / 2 + 210 + Math.floor(i / 30) * 22;
          const g = Math.min(1, gather * (1 + random(`d${i}`) * 0.5));
          const o = interpolate(frame, [4, 16, 70, 96], [0, 0.9, 0.9, 0.5], clamp);
          return <rect key={i} x={sx + (tx - sx) * g} y={sy + (ty - sy) * g} width={14} height={14} fill={i % 3 ? C.engine : C.tool} opacity={o} />;
        })}
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: pixel, fontSize: 30, color: C.tool, letterSpacing: 6, marginBottom: 18, opacity: ramp(frame, 40, 60) }}>PRESS START</div>
        <div style={{ fontFamily: display, fontSize: 170, fontWeight: 700, letterSpacing: -5, lineHeight: 1, opacity: title, textAlign: "center",
          filter: `blur(${(1 - title) * 18}px)`, transform: `scale(${1.12 - 0.12 * title})`,
          background: `linear-gradient(180deg, #ffffff 30%, ${C.engine} 120%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingBottom: 12 }}>
          {t.title}
        </div>
        <div style={T({ fontSize: 42, color: C.dim, marginTop: 18 })}><Reveal text={t.subtitle} delay={88} stagger={3} /></div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- Part I ----------------------------------------------------------------------------------------------------

export const Questions: React.FC = () => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText().questions;
  const colors = [C.engine, C.violet, C.tool];
  return (
    <AbsoluteFill>
      <Heading eyebrow={t.eyebrow} title={t.title} />
      {t.cards.map((card, i) => {
        const from = at("questions", t.cues.cards[i]);
        const q = interpolate(frame, [from, from + 20], [0, 1], { ...clamp, easing: out3 });
        return (
          <div key={i} style={{ position: "absolute", left: 120 + i * 570, top: 300, width: 530, height: 400, borderRadius: 26, padding: 40,
            background: "rgba(22,19,46,0.8)", border: `1.5px solid ${colors[i]}66`, opacity: q, transform: `translateY(${(1 - q) * 50}px) rotate(${(1 - q) * (i - 1) * 3}deg)`,
            boxShadow: `0 0 60px ${colors[i]}22` }}>
            <div style={{ fontFamily: pixel, fontSize: 64, color: colors[i] }}>{`0${i + 1}`}</div>
            <div style={{ fontFamily: display, fontSize: 56, fontWeight: 700, color: C.text, marginTop: 30, lineHeight: 1.1 }}>{card.q}</div>
            <div style={T({ fontSize: 30, color: C.dim, marginTop: 22 })}>{card.a}</div>
          </div>
        );
      })}
      <div style={T({ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, fontWeight: 600, color: C.how,
        opacity: ramp(frame, at("questions", t.cues.footer), at("questions", t.cues.footer) + 18) })}>{t.footer}</div>
    </AbsoluteFill>
  );
};

/** Engines placed by where they run (x: browser → native) and what they draw (y: 2D → 3D). */
const MAP_NODES = [
  { name: "Phaser", x: 0.1, y: 0.2, cue: "two" },
  { name: "PixiJS", x: 0.24, y: 0.1, cue: "two" },
  { name: "three.js", x: 0.16, y: 0.84, cue: "three" },
  { name: "Godot", x: 0.5, y: 0.5, cue: "godot" },
  { name: "Unity", x: 0.78, y: 0.42, cue: "heavy" },
  { name: "Unreal", x: 0.9, y: 0.88, cue: "heavy" },
] as const;

export const MapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText().map;
  const B = { x0: 300, x1: 1620, y0: 250, y1: 820 };
  const X = (u: number) => B.x0 + u * (B.x1 - B.x0);
  const Y = (v: number) => B.y1 - v * (B.y1 - B.y0);
  const axes = ramp(frame, 4, 34);
  const cueOf = (k: keyof typeof t.cues) => at("map", t.cues[k]);
  const zone = (from: number) => interpolate(frame, [from, from + 20], [0, 1], { ...clamp, easing: out3 });
  return (
    <AbsoluteFill>
      <Heading eyebrow={t.eyebrow} title={t.title} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <rect x={X(0.02)} y={Y(0.98)} width={(X(0.34) - X(0.02)) * zone(cueOf("two"))} height={Y(0.02) - Y(0.98)} rx={30} fill={C.engine} opacity={0.07} />
        <rect x={X(0.66)} y={Y(0.98)} width={(X(0.98) - X(0.66)) * zone(cueOf("heavy"))} height={Y(0.02) - Y(0.98)} rx={30} fill={C.how} opacity={0.07} />
        <ellipse cx={X(0.5)} cy={Y(0.5)} rx={260 * zone(cueOf("godot"))} ry={260 * zone(cueOf("godot"))} fill={accentOf("Godot")} opacity={0.08} />
        <line x1={B.x0} y1={B.y1} x2={B.x0 + (B.x1 - B.x0) * axes} y2={B.y1} stroke={C.line} strokeWidth={3} />
        <line x1={B.x0} y1={B.y1} x2={B.x0} y2={B.y1 - (B.y1 - B.y0) * axes} stroke={C.line} strokeWidth={3} />
        <g opacity={axes} style={{ fontFamily: sans, fontSize: 28, fill: C.dim }}>
          <text x={B.x0} y={B.y1 + 50}>{t.web}</text>
          <text x={B.x1} y={B.y1 + 50} textAnchor="end">{t.native} →</text>
          <text x={B.x0 - 30} y={B.y1} textAnchor="end">{t.flat}</text>
          <text x={B.x0 - 30} y={B.y0 + 10} textAnchor="end">{t.deep}</text>
        </g>
        <g style={{ fontFamily: sans, fontSize: 24, fill: C.faint, fontStyle: "italic" }}>
          <text x={X(0.18)} y={Y(0.98) - 14} textAnchor="middle" opacity={zone(cueOf("two"))}>{t.light}</text>
          <text x={X(0.5)} y={Y(0.5) + 300} textAnchor="middle" opacity={zone(cueOf("godot"))}>{t.both}</text>
          <text x={X(0.82)} y={Y(0.98) - 14} textAnchor="middle" opacity={zone(cueOf("heavy"))}>{t.heavy}</text>
        </g>
        {MAP_NODES.map((n, i) => {
          const from = cueOf(n.cue) + (n.name === "PixiJS" || n.name === "Unreal" ? 12 : 0);
          const q = interpolate(frame, [from, from + 18], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 4 });
          const col = accentOf(n.name);
          const r = n.name === "Godot" ? 44 : 30;
          return (
            <g key={i} opacity={q} transform={`translate(${X(n.x)} ${Y(n.y)}) scale(${0.4 + 0.6 * q})`}>
              <circle r={r * 2.2} fill={col} opacity={0.12} />
              <rect x={-r / 2} y={-r / 2} width={r} height={r} fill={col} transform="rotate(45)" />
              <text y={r + 42} textAnchor="middle" style={{ fontFamily: display, fontSize: 38, fontWeight: 700, fill: C.text }}>{n.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Decide: React.FC = () => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText().decide;
  return (
    <AbsoluteFill>
      <Heading eyebrow={t.eyebrow} title={t.title} />
      {t.rows.map((row, i) => {
        const from = at("decide", row.cue);
        const q = interpolate(frame, [from, from + 14], [0, 1], { ...clamp, easing: out3 });
        const arrow = ramp(frame, from + 6, from + 22);
        const pick = interpolate(frame, [from + 16, from + 30], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 4 });
        const col = accentOf(row.pick);
        const y = 250 + i * 104;
        return (
          <React.Fragment key={i}>
            <div style={T({ position: "absolute", left: 140, top: y, width: 900, fontSize: 38, fontWeight: 500, opacity: q,
              transform: `translateX(${(1 - q) * -30}px)` })}>{row.when}</div>
            <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
              <line x1={1060} y1={y + 26} x2={1060 + 300 * arrow} y2={y + 26} stroke={col} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" />
              {arrow > 0.95 ? <path d={`M ${1350} ${y + 14} L ${1366} ${y + 26} L ${1350} ${y + 38}`} fill="none" stroke={col} strokeWidth={4} /> : null}
            </svg>
            <div style={{ position: "absolute", left: 1400, top: y - 10, padding: "8px 30px", borderRadius: 16, background: `${col}22`,
              border: `2px solid ${col}`, fontFamily: display, fontSize: 44, fontWeight: 700, color: C.text, opacity: pick,
              transform: `scale(${0.6 + 0.4 * pick})`, transformOrigin: "left center", boxShadow: `0 0 30px ${col}${hex(0.3 * pick)}` }}>{row.pick}</div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// ---- Part II ---------------------------------------------------------------------------------------------------

export const Pipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText().pipeline;
  const stepsAt = at("pipeline", t.cues.steps);
  const toolsAt = at("pipeline", t.cues.tools);
  const xs = t.steps.map((_, i) => 230 + i * 292);
  const belt = ramp(frame, stepsAt - 20, stepsAt + 40);
  return (
    <AbsoluteFill>
      <Heading eyebrow={t.eyebrow} title={t.title} color={C.tool} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <line x1={120} y1={500} x2={120 + 1680 * belt} y2={500} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {Array.from({ length: 14 }, (_, i) => {
          const x = 120 + (((frame * 3 + i * 120) % 1680) + 1680) % 1680;
          return x < 120 + 1680 * belt ? <rect key={i} x={x - 7} y={493} width={14} height={14} fill={C.tool} opacity={0.6} /> : null;
        })}
      </svg>
      {t.steps.map((step, i) => {
        const from = stepsAt + i * 10;
        const q = interpolate(frame, [from, from + 16], [0, 1], { ...clamp, easing: out3 });
        return (
          <div key={step} style={{ position: "absolute", left: xs[i] - 125, top: 430, width: 250, height: 140, borderRadius: 20,
            background: "rgba(22,19,46,0.92)", border: `1.5px solid ${C.tool}77`, display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
            <div style={{ fontFamily: pixel, fontSize: 22, color: C.tool }}>{`0${i + 1}`}</div>
            <div style={{ fontFamily: display, fontSize: 40, fontWeight: 700, color: C.text }}>{step}</div>
          </div>
        );
      })}
      {t.tools.map((list, i) => list.map((tool, j) => {
        const from = toolsAt + i * 6 + j * 8;
        const q = interpolate(frame, [from, from + 16], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 4 });
        const col = accentOf(tool);
        return (
          <div key={`${i}-${j}`} style={T({ position: "absolute", left: xs[i] - 110, top: 620 + j * 70, width: 220, textAlign: "center",
            padding: "8px 0", borderRadius: 999, border: `2px solid ${col}`, background: `${col}1c`, fontSize: 28, fontWeight: 600,
            opacity: q, transform: `translateY(${(1 - q) * -40}px)` })}>{tool}</div>
        );
      }))}
    </AbsoluteFill>
  );
};

export const Recipes: React.FC = () => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText().recipes;
  const colors = [accentOf("Phaser"), accentOf("Godot"), accentOf("Unity")];
  return (
    <AbsoluteFill>
      <Heading eyebrow={t.eyebrow} title={t.title} color={C.tool} />
      {t.columns.map((col, i) => {
        const from = at("recipes", col.cue);
        const q = interpolate(frame, [from, from + 18], [0, 1], { ...clamp, easing: out3 });
        return (
          <div key={i} style={{ position: "absolute", left: 120 + i * 570, top: 280, width: 530, height: 520, borderRadius: 26, padding: "34px 38px",
            background: "rgba(22,19,46,0.85)", border: `1.5px solid ${colors[i]}77`, opacity: q, transform: `translateY(${(1 - q) * 50}px)` }}>
            <div style={{ fontFamily: pixel, fontSize: 22, color: colors[i] }}>{`RECIPE 0${i + 1}`}</div>
            <div style={{ fontFamily: display, fontSize: 44, fontWeight: 700, color: C.text, marginTop: 10, lineHeight: 1.1 }}>{col.title}</div>
            <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14 }}>
              {col.items.map((item, j) => {
                const r = ramp(frame, from + 14 + j * 9, from + 28 + j * 9);
                const name = Object.keys(ACCENT).find((k) => item.startsWith(k)) ?? item.split(" ")[0];
                return (
                  <div key={item} style={T({ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 500, opacity: r,
                    transform: `translateX(${(1 - r) * 24}px)` })}>
                    <div style={{ width: 16, height: 16, background: accentOf(name), transform: "rotate(45deg)", flex: "none" }} />{item}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const at = useAt();
  const t = useText().finale;
  const colors = [C.use, C.engine, C.how];
  const lineAt = at("finale", t.cues.line);
  return (
    <AbsoluteFill>
      {t.tiers.map((tier, i) => {
        const from = at("finale", t.cues.tiers[i]);
        const q = interpolate(frame, [from, from + 18], [0, 1], { ...clamp, easing: out3 });
        const h = 210 + i * 110;
        return (
          <div key={tier} style={{ position: "absolute", left: 360 + i * 420, top: 760 - h, width: 380, height: h * q, overflow: "hidden",
            borderRadius: "20px 20px 0 0", background: `linear-gradient(180deg, ${colors[i]}44, ${colors[i]}10)`, border: `2px solid ${colors[i]}`,
            borderBottom: "none", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 26 }}>
            <div style={{ fontFamily: pixel, fontSize: 26, color: colors[i] }}>{`0${i + 1}`}</div>
            <div style={{ fontFamily: display, fontSize: 56, fontWeight: 700, color: C.text }}>{tier}</div>
            <div style={T({ fontSize: 28, color: C.dim })}>{t.tierSub[i]}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 300, right: 300, top: 760, height: 4, background: C.line }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: display, fontSize: 64, fontWeight: 700,
        color: C.text, padding: "0 200px" }}>
        {frame >= lineAt ? <Reveal text={t.line} delay={lineAt} stagger={4} /> : null}
      </div>
    </AbsoluteFill>
  );
};

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useText().outro;
  const line = (label: string, text: string, i: number) => {
    const p = interpolate(frame, [24 + i * 8, 44 + i * 8], [0, 1], { ...clamp, easing: out3 });
    return (
      <div style={T({ fontSize: 28, color: C.dim, marginTop: 16, opacity: p, transform: `translateY(${(1 - p) * 18}px)` })}>
        <span style={{ color: C.tool, fontWeight: 600 }}>{label}</span> {text}
      </div>
    );
  };
  const s = useSpring(0);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 220px" }}>
      <div style={{ fontFamily: pixel, fontSize: 34, color: C.engine, letterSpacing: 6, opacity: s, marginBottom: 20 }}>GAME OVER · CONTINUE?</div>
      <div style={{ fontFamily: display, fontSize: 100, fontWeight: 700, color: C.text, marginBottom: 30, letterSpacing: -2 }}><Reveal text={t.title} delay={4} stagger={5} /></div>
      {line(t.sources, t.sourcesText, 0)}
      {line(t.music, MUSIC.map((m) => `“${m.title}”`).join(" · ") + ` — ${MUSIC[0].composer}, ${MUSIC[0].license}`, 1)}
      <div style={T({ fontSize: 24, color: C.faint, marginTop: 44, opacity: ramp(frame, 60, 80) })}>{t.made}</div>
    </AbsoluteFill>
  );
};
