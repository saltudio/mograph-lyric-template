import React from 'react';
import {Composition} from 'remotion';
import {LyricMV} from './Main';
import {SONG, DUR_F} from './song';
export const Root: React.FC = () => (
  <Composition id="LyricMV" component={LyricMV} durationInFrames={DUR_F} fps={SONG.fps} width={SONG.width} height={SONG.height} />
);
