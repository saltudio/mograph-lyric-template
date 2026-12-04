import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

/**
 * Koleksi Kurva cubicBezier Terverifikasi Matematis (Alight Motion Project 4, 5, & 23).
 * ATURAN PENTING: Jangan terpaku 1 template! Pilih kurva sesuai durasi & kebutuhan kecepatan awal:
 * - Butuh pop instan (78.9% di t=10%) + ekor panjang (1 arah) -> EZ.expoPop
 * - Keyframe panjang (60-118 fr) dengan ease-in rapi & ekor panjang -> EZ.sharpMax / EZ.sharpDeep
 * - Objek cepat tapi mendarat mulus (Project 4) -> EZ.fastGlide
 * - Estafet kamera multi-segmen (Project 5 & 23) -> EZ.p5Null1, EZ.amTail, EZ.amMid, EZ.amSmooth, EZ.amSym
 */
export const EZ = {
  expoPop: Easing.bezier(0.06, 0.96, 0.0, 1.0),     // Pop instan (78.9% @ t=10%) + ekor sangat panjang (Long-Tail Sharp Easing)
  sharpMax: Easing.bezier(0.42, 0.0, 0.0, 1.0),     // Ease-In-Out paling tajam (86.0% @ t=50%, Project 5 Null 2 & Project 4)
  sharpDeep: Easing.bezier(0.42, 0.0, 0.08, 1.0),   // Tajam untuk long-keyframe zoom/pan 45-60 frame (83.0% @ t=50%)
  fastGlide: Easing.bezier(0.42, 0.0, 0.1407, 1.0), // Cepat & mendarat halus (80.2% @ t=50%, Project 4 Null 1)
  p5Null1: Easing.bezier(0.42, 0.0, 0.1851, 1.0),   // Estafet kamera panjang awal (77.9% @ t=50%, Project 5 Null 1)
  amTail: Easing.bezier(0.42, 0.0, 0.3556, 1.0),    // Masuk tegas, ekor pengereman panjang (Project 23 Move 1)
  amMid: Easing.bezier(0.42, 0.0, 0.4388, 1.0),     // Standar kamera estafet (Project 23 Move 2 & 4)
  amSmooth: Easing.bezier(0.42, 0.0, 0.4984, 1.0),  // Settle & drift halus (Project 23 Move 5)
  amSym: Easing.bezier(0.42, 0.0, 0.58, 1.0),       // S-curve ease-in-out seimbang (50.0% @ t=50%)
  amOut: Easing.bezier(0.42, 0.0, 0.0, 1.0),        // Alias kompatibilitas v1 (= sharpMax)
  whip: Easing.bezier(0.68, 0.0, 0.28, 1.0),        // Whip-pan cepat antar scene
  // -- 8 Kurva Baru Terverifikasi Matematis (Alight Motion Gemini 3 & Project 86, 60 fps) --
  impactSlam: Easing.bezier(0.0, 1.0, 0.0, 1.0),      // Hantaman skala ekstrem (74.8% @ t=5%, 84.6% @ t=10%)
  knotSnap: Easing.bezier(0.0, 0.27, 0.0, 1.0),       // Tarikan balik ujung vektor <knot> (55.4% @ t=10%)
  impactOut: Easing.bezier(0.0, 0.0, 0.0, 1.0),       // Shockwave/ghost echo tanpa ease-in (44.6% @ t=10%, 89.0% @ t=50%)
  cardUnfold: Easing.bezier(0.34, 0.0, 0.0, 1.0),     // Mekar width/height kartu tanpa distorsi scale (49.2% @ t=25%)
  whipExit: Easing.bezier(0.63, 0.0, 0.35, 1.0),      // Akselerasi rotasi/zoom keluar scene (1.0% @ t=10%, 93.0% @ t=75%)
  hyperExit: Easing.bezier(0.8918, 0.0, 0.3185, 1.0), // Tahan lama lalu terbang menembus kamera (25.1% @ t=50%, 92.5% @ t=75%)
  ultraWhip: Easing.bezier(1.0, 0.0, 0.3905, 1.0),    // Swipe keluar ekstrem di ujung scene (16.4% @ t=50%, 88.5% @ t=75%)
  arcTension: Easing.bezier(1.0, 0.0, 0.0, 1.0),      // Ketegangan loading ring lalu melesat di tengah (0.4% @ t=10%, 50.0% @ t=50%)
};

/**
 * Additive Keyframe Overlapping (equivalen parenting Null estafet di Alight Motion).
 * Untuk gerak multi-arah (2+ perubahan arah), jumlahkan beberapa add() dengan overlap 65%-84%.
 */
export const add = (
  f: number,
  start: number,
  end: number,
  delta: number,
  easing: (t: number) => number = EZ.amMid
): number => interpolate(f, [start, end], [0, delta], {easing, ...CLAMP});

/**
 * Long-Tail Sharp Easing ("Keyframe Ekor Panjang" - New Project 5).
 * Gunakan untuk gerak 1 arah tunggal (foto kecil->besar, tile grid muncul, logo geser)
 * agar 20% awal tetap cepat/punchy dan 80% sisanya meluncur halus tanpa pernah jatuh ke V = 0.
 */
export const longTail = (
  f: number,
  start: number,
  durationFrames: number,
  from: number,
  to: number,
  easing: (t: number) => number = EZ.expoPop
): number =>
  interpolate(f, [start, start + durationFrames], [from, to], {easing, ...CLAMP});

export type CamMove = {
  s: number; // start frame (mulai di 65%-84% segmen sebelumnya untuk overlapping!)
  e: number; // end frame
  dx?: number;
  dy?: number;
  ds?: number;
  dr?: number;
  drx?: number;
  dry?: number;
  ez?: (t: number) => number;
};

/**
 * Evaluator Rantai Kamera Estafet 2D (Ping-Pong Null Camera Rig).
 * Menjumlahkan seluruh vektor perpindahan sehingga V_total = sum(V_i).
 * CATATAN: Jangan tambahkan Math.sin/cos wobble pada hasil kamera!
 */
export const evalCamChain = (
  f: number,
  moves: CamMove[],
  base: {x?: number; y?: number; s?: number; r?: number} = {}
) => {
  let x = base.x ?? 0;
  let y = base.y ?? 0;
  let s = base.s ?? 1;
  let r = base.r ?? 0;
  for (const m of moves) {
    const ez = m.ez ?? EZ.amMid;
    if (m.dx) x += add(f, m.s, m.e, m.dx, ez);
    if (m.dy) y += add(f, m.s, m.e, m.dy, ez);
    if (m.ds) s += add(f, m.s, m.e, m.ds, ez);
    if (m.dr) r += add(f, m.s, m.e, m.dr, ez);
  }
  return {x, y, s, r};
};

/**
 * Evaluator Rantai Kamera Estafet 6D (x, y, scale, rotZ, rotX, rotY).
 * Pasang bersama `transformOrigin: '0 0'` dan `translate3d(cx, cy, 0) ... translate3d(-cx, -cy, 0)`.
 */
export const evalCam6D = (
  f: number,
  moves: CamMove[],
  base: {x?: number; y?: number; s?: number; rz?: number; rx?: number; ry?: number} = {}
) => {
  let x = base.x ?? 0;
  let y = base.y ?? 0;
  let s = base.s ?? 1;
  let rz = base.rz ?? 0;
  let rx = base.rx ?? 0;
  let ry = base.ry ?? 0;
  for (const m of moves) {
    const ez = m.ez ?? EZ.amMid;
    if (m.dx) x += add(f, m.s, m.e, m.dx, ez);
    if (m.dy) y += add(f, m.s, m.e, m.dy, ez);
    if (m.ds) s += add(f, m.s, m.e, m.ds, ez);
    if (m.dr) rz += add(f, m.s, m.e, m.dr, ez);
    if (m.drx) rx += add(f, m.s, m.e, m.drx, ez);
    if (m.dry) ry += add(f, m.s, m.e, m.dry, ez);
  }
  return {x, y, s, rz, rx, ry};
};

/** Hook frame lokal per scene agar tiap scene bisa ditulis mulai dari frame 0 */
export const useF = (sceneStartFrame: number): number => {
  const globalFrame = useCurrentFrame();
  return globalFrame - sceneStartFrame;
};

let _measureCtx: CanvasRenderingContext2D | null = null;
export const measureTextWidth = (text: string, font: string): number => {
  if (typeof document === 'undefined') {
    return text.length * 36;
  }
  if (!_measureCtx) {
    _measureCtx = document.createElement('canvas').getContext('2d');
  }
  if (!_measureCtx) return text.length * 36;
  _measureCtx.font = font;
  return _measureCtx.measureText(text).width;
};

/**
 * Row: Baris kata kinetic typography dengan blur-in per kata dan re-center otomatis.
 */
export const Row: React.FC<{
  words: string[];
  f: number;
  startFrame?: number;
  stagger?: number;
  dur?: number;
  y?: number;
  canvasWidth?: number;
  fontSize?: number;
  fontWeight?: number;
  fontFamily?: string;
  color?: string;
  gap?: number;
}> = ({
  words,
  f,
  startFrame = 0,
  stagger = 7,
  dur = 28,
  y = 540,
  canvasWidth = 1080,
  fontSize = 72,
  fontWeight = 700,
  fontFamily = '"Inter", -apple-system, sans-serif',
  color = '#111114',
  gap = 20,
}) => {
  const fontSpec = `${fontWeight} ${fontSize}px ${fontFamily}`;
  const widths = words.map((w) => measureTextWidth(w, fontSpec));
  const progs = words.map((_, i) =>
    interpolate(f, [startFrame + i * stagger, startFrame + i * stagger + dur], [0, 1], {
      easing: EZ.expoPop,
      ...CLAMP,
    })
  );

  let totalW = 0;
  words.forEach((_, i) => {
    const p = progs[i];
    if (p > 0.001) {
      totalW += widths[i] * p + (i > 0 ? gap * p : 0);
    }
  });

  let cursorX = (canvasWidth - totalW) / 2;

  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {words.map((word, i) => {
        const p = progs[i];
        const x = cursorX;
        cursorX += widths[i] * p + gap * p;
        if (p <= 0.001) return null;
        const blur = (1 - p) * 14;
        const ty = (1 - p) * 18;
        const sc = 0.94 + 0.06 * p;
        return (
          <span
            key={`${word}-${i}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              fontFamily,
              fontSize,
              fontWeight,
              color,
              whiteSpace: 'nowrap',
              opacity: Math.min(1, p * 2.2),
              filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
              transform: `translateY(${ty.toFixed(1)}px) scale(${sc.toFixed(4)})`,
              transformOrigin: 'left center',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const Tile: React.FC<{
  width?: number;
  height?: number;
  radius?: number;
  bg?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({width = 220, height = 220, radius = 36, bg = '#FFFFFF', style, children}) => (
  <div
    style={{
      width,
      height,
      borderRadius: radius,
      backgroundColor: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow:
        '0 4px 12px rgba(0,0,0,0.06), 0 18px 40px rgba(0,0,0,0.12), 0 32px 64px rgba(0,0,0,0.08)',
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Trans: Pembungkus transisi tumpang tindih (+/-8 frame) anti black-flash.
 * Scene lama TETAP opaque (opacity = inP) saat keluar sambil blur + sedikit scale.
 */
export const Trans: React.FC<{
  f: number;
  dur: number;
  overlap?: number;
  children: React.ReactNode;
}> = ({f, dur, overlap = 8, children}) => {
  if (f < -2 || f > dur + overlap + 2) return null;
  const inP = interpolate(f, [0, overlap], [0, 1], {easing: EZ.expoPop, ...CLAMP});
  const outP = interpolate(f, [dur - overlap, dur], [0, 1], {easing: EZ.amMid, ...CLAMP});
  const blur = (1 - inP) * 10 + outP * 10;
  const scale = 1 + outP * 0.04;
  return (
    <AbsoluteFill
      style={{
        opacity: inP,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
        transform: `scale(${scale.toFixed(4)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const LiveWaveform: React.FC<{
  f: number;
  rms: number[];
  dark?: boolean;
  bottom?: number;
}> = ({f, rms, dark = false, bottom = 34}) => {
  const idx = Math.max(0, Math.min(rms.length - 1, f));
  const amp = rms[idx] ?? 0.2;
  const pts: string[] = [];
  const count = 44;
  const w = 360;
  const h = 44;
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = t * w;
    const env = Math.sin(t * Math.PI);
    const wave = Math.sin(i * 1.65 + f * 0.65) * 0.6 + Math.cos(i * 2.9 - f * 0.9) * 0.4;
    const y = h / 2 + wave * env * amp * 19;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom, display: 'flex', justifyContent: 'center', pointerEvents: 'none', zIndex: 50}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.88)' : 'rgba(18,18,22,0.85)'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Progres linear ter-clamp [0, 1] untuk opacity/fade singkat. */
export const prog = (f: number, s: number, e: number): number =>
  Math.max(0, Math.min(1, (f - s) / Math.max(1, e - s)));

/**
 * Exponential Optical Zoom (v3.0):
 * s(p) = s0 * (s1 / s0)^p agar laju perubahan optik d(ln s)/dp konstan pada zoom >2x.
 */
export const expZoom = (s0: number, s1: number, p: number): number =>
  s0 * Math.pow(s1 / s0, Math.max(0, Math.min(1, p)));

/**
 * Focus-Lock untuk Exponential Optical Zoom (v3.0):
 * Menjaga titik fokus (x0, y0) -> (x1, y1) bergerak lurus sempurna tanpa meleset saat skala berubah ekstrem.
 */
export const expZoomFocus = (
  x0: number,
  y0: number,
  s0: number,
  x1: number,
  y1: number,
  s1: number,
  p: number
) => {
  const s = expZoom(s0, s1, p);
  const denom = 1 / s1 - 1 / s0;
  const w = Math.abs(denom) < 1e-6 ? p : (1 / s - 1 / s0) / denom;
  return {x: x0 + (x1 - x0) * w, y: y0 + (y1 - y0) * w, s};
};

/**
 * Velocity-Driven Motion Blur (v3.0):
 * Mengubah kecepatan finite-difference |now - prev| menjadi radius blur SVG (0 px saat lambat).
 */
export const velBlur = (now: number, prev: number, gain = 0.14, maxBlur = 28): number => {
  const b = Math.abs(now - prev) * gain;
  return b < 0.5 ? 0 : Math.min(maxBlur, b);
};

/**
 * Radial Exposure Light-Bloom (v3.0):
 * Mengembalikan opacity [0..maxOpacity] berbentuk kurva parabolik halus tepat di puncak beat cut.
 */
export const beatBloom = (frame: number, peakF: number, halfWidth = 6, maxOpacity = 0.28): number => {
  const dist = Math.abs(frame - peakF);
  if (dist > halfWidth) return 0;
  const x = 1 - dist / halfWidth;
  return maxOpacity * x * x;
};
