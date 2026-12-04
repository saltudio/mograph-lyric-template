// Kamera estafet otomatis dari timing lirik (KMMS: additive keyframe overlapping).
// Tiap baris = satu langkah kamera dua arah (zoom + pan/tilt). Langkah berikut mulai
// sebelum langkah sebelumnya selesai (overlap ~70%), jadi kamera tidak pernah berhenti.
import {EZ, CamMove, evalCam6D, velBlur} from './kit';
import {SONG} from './song';

const fps = SONG.fps;
const pattern = [
  {dx: -70, dy: -40, ds: 0.10, dr: 1.2},
  {dx: 80, dy: 30, ds: -0.06, dr: -1.6},
  {dx: -40, dy: 70, ds: 0.12, dr: 0.8},
  {dx: 60, dy: -60, ds: -0.08, dr: -0.6},
];
const eases = [EZ.p5Null1, EZ.amMid, EZ.amTail, EZ.amSmooth];

export const MOVES: CamMove[] = SONG.lines.flatMap((l, i) => {
  const p = pattern[i % pattern.length];
  const s = Math.round((l.start - 0.25) * fps);
  const len = Math.max(40, Math.round((l.end - l.start + 0.6) * fps));
  const drift: CamMove = {s, e: s + len, ...p, ez: eases[i % eases.length]};
  // punch kecil di kata hero pertama (zoom + rotasi, dua arah)
  const hw = l.hero?.length ? l.words.find((w) => l.hero!.includes(w.w.toUpperCase())) : undefined;
  const punch: CamMove[] = hw ? [{s: Math.round((hw.t - 0.05) * fps), e: Math.round((hw.t + 0.55) * fps), ds: 0.05, dr: i % 2 ? 0.7 : -0.7, ez: EZ.expoPop}] : [];
  return [drift, ...punch];
});

export const cam = (f: number) => evalCam6D(f, MOVES, {s: 1});
export const camBlur = (f: number) => {
  const a = cam(f), b = cam(f - 1);
  return velBlur(Math.hypot(a.x - b.x, a.y - b.y) + Math.abs(a.s - b.s) * 900, 0, 0.5, 18);
};
