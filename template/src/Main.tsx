// Komposisi utama: dunia (background + elemen + teks) adalah anak dari satu rig kamera (unified parenting).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CLAMP, beatBloom} from './kit';
import {SONG, lineAt} from './song';
import {cam, camBlur} from './camera';
import {LineText} from './Typo';
import {ELEMENTS} from './elements/registry';

const FONTS: [string, string][] = [
  ['Hero', 'fonts/Anton-Regular.ttf'],
  ['Punch', 'fonts/poppins-latin-900-normal.woff2'],
  ['Body', 'fonts/PlusJakartaSans-800.woff2'],
  ['Mono', 'fonts/JetBrainsMono-700.woff2'],
];

export const LyricMV: React.FC = () => {
  const f = useCurrentFrame();
  const fps = SONG.fps;
  const t = f / fps;
  const [h] = useState(() => delayRender('fonts'));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    Promise.all(FONTS.map(([n, u]) => new FontFace(n, `url(${staticFile(u)})`).load().then((x) => (document.fonts as any).add(x)))).then(() => { setReady(true); continueRender(h); });
  }, [h]);
  if (!ready) return null;

  const st = SONG.style;
  const c = cam(f);
  const blur = camBlur(f);
  const beat = Math.max(0, ...SONG.beats.map((b) => beatBloom(f, Math.round(b * fps), 6, 1)));
  const bloom = Math.max(0, ...SONG.downbeats.map((b) => beatBloom(f, Math.round(b * fps), 8, 0.22)));
  const k = lineAt(t);
  const fade = interpolate(t, [0, SONG.fadeIn, SONG.duration - SONG.fadeOut, SONG.duration], [0, 1, 1, 0], CLAMP);
  const cx = SONG.width / 2, cy = SONG.height / 2;
  const show = [k - 1, k].filter((i) => i >= 0 && t < SONG.lines[i].end + 0.8);

  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, ${st.bg2}, ${st.bg} 70%)`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate3d(${cx + c.x}px, ${cy + c.y}px, 0) scale(${c.s}) rotate(${c.rz}deg) translate3d(${-cx}px, ${-cy}px, 0)`, filter: blur ? `blur(${blur * 0.35}px)` : undefined}}>
        {show.map((i) => {
          const l = SONG.lines[i];
          const El = l.element ? ELEMENTS[l.element] : undefined;
          return (
            <React.Fragment key={i}>
              {El ? <El t={t} start={l.start} end={l.end} beat={beat} /> : null}
              <LineText line={l} t={t} idx={i} />
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{background: st.accent, opacity: bloom, mixBlendMode: 'screen'}} />
      {st.grain ? <Img src={staticFile(`grain${f % 2}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.07, mixBlendMode: 'overlay'}} /> : null}
      <AbsoluteFill style={{background: '#000', opacity: 1 - fade}} />
    </AbsoluteFill>
  );
};
