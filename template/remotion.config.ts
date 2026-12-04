import {Config} from '@remotion/cli/config';
// swangle = CPU WebGL di VM tanpa GPU. Di Colab GPU pakai wrapper Chrome (lihat docs/COLAB.md).
Config.setChromiumOpenGlRenderer('swangle');
