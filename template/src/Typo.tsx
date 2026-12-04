// Mekanik masuk teks. Tiap baris pakai satu mekanik (anti-slideshow): mask, blur, slam, letters.
import React from 'react';
import {EZ, longTail} from './kit';
import {Line, SONG} from './song';

const ap = (t: number, t0: number, dur: number, ez = EZ.expoPop) => longTail(t, t0, dur, 0, 1, ez);
const clean = (s: string) => s.replace(/['"\u2018\u2019\u201C\u201D]/g, '');

export const LineText: React.FC<{line: Line; t: number; idx: number}> = ({line, t, idx}) => {
  const st = SONG.style;
  const W = SONG.width;
  const entry = line.entry ?? (['mask', 'blur', 'slam', 'letters'] as const)[idx % 4];
  const exitP = ap(t, line.end + 0.05, 0.5, EZ.whipExit);
  const words = line.words.length ? line.words : line.text.split(' ').map((w, i) => ({w, t: line.start + i * 0.25}));
  const heroSet = new Set((line.hero ?? []).map((h) => h.toUpperCase()));
  const align = line.layout === 'left' ? 'flex-start' : 'center';
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: SONG.height * 0.30, display: 'flex', flexWrap: 'wrap', justifyContent: align, alignItems: 'baseline', columnGap: 26, rowGap: 0,
      transform: `translate(${exitP * (idx % 2 ? 420 : -420)}px, ${-exitP * 260}px) rotate(${exitP * (idx % 2 ? 8 : -8)}deg)`, filter: exitP > 0.02 ? `blur(${exitP * 18}px)` : undefined, opacity: 1 - exitP * 0.9}}>
      {words.map((wd, i) => {
        const hero = heroSet.has(clean(wd.w).toUpperCase());
        const size = hero ? Math.min(W * 0.30, (W - 140) / Math.max(3, clean(wd.w).length) * 1.55) : W * 0.085;
        const p = ap(t, wd.t - 0.05, hero ? 0.7 : 0.5, entry === 'slam' && hero ? EZ.impactSlam : EZ.expoPop);
        const font = hero ? st.heroFont : st.bodyFont;
        const color = hero ? st.accent : st.fg;
        const base: React.CSSProperties = {display: 'inline-block', fontFamily: font, fontSize: size, lineHeight: hero ? 0.95 : 1.15, color, textTransform: hero ? 'uppercase' : undefined, width: hero ? '100%' : undefined, textAlign: 'center'};
        const text = clean(wd.w);
        if (entry === 'mask') return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', width: base.width}}><span style={{...base, transform: `translateY(${(1 - p) * 110}%)`}}>{text}</span></span>);
        if (entry === 'blur') return (
          <span key={i} style={{...base, opacity: p, filter: p < 0.99 ? `blur(${(1 - p) * 16}px)` : undefined, transform: `scale(${0.9 + 0.1 * p})`}}>{text}</span>);
        if (entry === 'slam') return (
          <span key={i} style={{...base, opacity: Math.min(1, p * 3), transform: `scale(${1 + (1 - p) * (hero ? 0.6 : 0.25)})`, filter: p < 0.97 ? `blur(${(1 - p) * 12}px)` : undefined}}>{text}</span>);
        return (
          <span key={i} style={{...base, display: 'inline-flex', justifyContent: 'center'}}>
            {text.split('').map((c, k) => { const q = ap(t, wd.t - 0.05 + k * 0.03, 0.45); return <span key={k} style={{display: 'inline-block', opacity: q, transform: `translateY(${(1 - q) * 60}px) rotate(${(1 - q) * (k % 2 ? 14 : -14)}deg)`}}>{c}</span>; })}
          </span>);
      })}
    </div>
  );
};
