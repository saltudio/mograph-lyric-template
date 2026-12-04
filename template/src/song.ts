// Semua data lagu dibaca dari public/song/song.json. Ganti file itu, kode tidak perlu diubah.
import song from '../public/song/song.json';

export type Word = {w: string; t: number};
export type Line = {
  text: string;
  start: number; // detik
  end: number;
  words: Word[]; // onset tiap kata (detik), dari tools/word_sync.py
  hero?: string[]; // kata yang dibuat besar
  entry?: 'mask' | 'blur' | 'slam' | 'letters';
  element?: string; // nama elemen di src/elements/registry.tsx
  layout?: 'stack' | 'left' | 'center';
};
export type Song = {
  title: string;
  artist: string;
  audio?: string;
  fps: number;
  width: number;
  height: number;
  duration: number;
  fadeIn: number;
  fadeOut: number;
  style: {bg: string; bg2: string; fg: string; accent: string; accent2: string; heroFont: string; bodyFont: string; grain: boolean};
  beats: number[];
  downbeats: number[];
  lines: Line[];
};
export const SONG = song as unknown as Song;
export const DUR_F = Math.round(SONG.duration * SONG.fps);
export const lineAt = (t: number) => {
  let k = -1;
  SONG.lines.forEach((l, i) => { if (t >= l.start - 0.35) k = i; });
  return k;
};
