// node stills.mjs 2.1 4.5 9.0  -> out/stills/s_2.10.png ... (cek visual sebelum render penuh)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
import path from 'path';
const times = process.argv.slice(2).map(Number);
const song = JSON.parse(fs.readFileSync('public/song/song.json', 'utf8'));
fs.mkdirSync('out/stills', {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'LyricMV'});
for (const t of times) {
  const frame = Math.round(t * song.fps);
  await renderStill({serveUrl, composition: comp, frame, output: `out/stills/s_${t.toFixed(2)}.png`, chromiumOptions: {gl: 'swangle'}});
  console.log('still', t);
}
process.exit(0);
