// Elemen pendukung per baris. Aturan lyric-mograph: tiap baris punya elemen yang sesuai MAKNA liriknya.
// Elemen di sini hanya contoh dasar. Untuk lagu baru, tambah komponen sendiri (objek 3D, UI, peta, dll)
// lalu daftarkan namanya di ELEMENTS dan isi "element" di song.json.
import React from 'react';
import {EZ, longTail} from '../kit';
import {SONG} from '../song';

export type ElProps = {t: number; start: number; end: number; beat: number};
const ap = (t: number, t0: number, d: number, ez = EZ.expoPop) => longTail(t, t0, d, 0, 1, ez);
const st = () => SONG.style;

// Cincin yang menggambar diri lalu berputar (cocok untuk: waktu, putaran, ulang)
const Ring: React.FC<ElProps> = ({t, start, beat}) => {
  const p = ap(t, start - 0.2, 1.2, EZ.sharpDeep);
  const r = 330;
  const c = 2 * Math.PI * r;
  return (
    <svg width={900} height={900} style={{position: 'absolute', left: SONG.width / 2 - 450, top: SONG.height * 0.62 - 450, transform: `rotate(${t * 18}deg) scale(${1 + beat * 0.04})`}}>
      <circle cx={450} cy={450} r={r} fill="none" stroke={st().accent} strokeWidth={22} strokeDasharray={`${c * p} ${c}`} strokeLinecap="round" />
      <circle cx={450} cy={450} r={r - 70} fill="none" stroke={st().accent2} strokeWidth={6} strokeDasharray="4 26" opacity={p} />
    </svg>
  );
};

// Ledakan garis dari tengah (cocok untuk: marah, kaget, puncak chorus)
const Burst: React.FC<ElProps> = ({t, start, beat}) => {
  const p = ap(t, start - 0.05, 0.9, EZ.impactOut);
  return (
    <svg width={SONG.width} height={SONG.width} style={{position: 'absolute', left: 0, top: SONG.height * 0.62 - SONG.width / 2}}>
      {Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r0 = 120 + p * 180, r1 = r0 + 60 + p * 260 + beat * 30;
        const cx = SONG.width / 2;
        return <line key={i} x1={cx + Math.cos(a) * r0} y1={cx + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cx + Math.sin(a) * r1} stroke={i % 2 ? st().accent : st().accent2} strokeWidth={14} strokeLinecap="round" opacity={1 - p * 0.6} />;
      })}
    </svg>
  );
};

// Kartu yang mekar dari ukuran (unfold by size, bukan scale). Cocok untuk: pesan, tiket, catatan
const Card: React.FC<ElProps> = ({t, start}) => {
  const p = ap(t, start - 0.1, 0.9, EZ.cardUnfold);
  const w = 760 * p, h = 460 * Math.min(1, p * 1.3);
  return (
    <div style={{position: 'absolute', left: SONG.width / 2 - w / 2, top: SONG.height * 0.70 - h / 2, width: w, height: h, borderRadius: 40, background: st().bg2, border: `6px solid ${st().accent}`, transform: `perspective(1400px) rotateX(${(1 - p) * 40}deg) rotateY(-10deg)`, boxShadow: '0 40px 80px rgba(0,0,0,.35)'}} />
  );
};

// Gelombang suara (cocok untuk: suara, teriak, sunyi)
const Wave: React.FC<ElProps> = ({t, start, beat}) => {
  const p = ap(t, start - 0.1, 0.8);
  const n = 28;
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: SONG.height * 0.66, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      {Array.from({length: n}).map((_, i) => {
        const h = (40 + 220 * Math.abs(Math.sin(i * 1.7 + t * 6))) * p * (0.8 + beat * 0.4);
        return <div key={i} style={{width: 18, height: h, borderRadius: 9, background: i % 3 ? st().accent : st().accent2}} />;
      })}
    </div>
  );
};

export const ELEMENTS: Record<string, React.FC<ElProps>> = {ring: Ring, burst: Burst, card: Card, wave: Wave};
