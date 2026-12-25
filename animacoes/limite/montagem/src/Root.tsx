import { Composition } from 'remotion';
import { Episodio, FPS, TOTAL_FRAMES } from './Episodio';

export const Root = () => (
  <Composition
    id="LimiteEp01"
    component={Episodio}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
    // usarImagens=false mostra placeholders até as artes existirem em public/cenas/01.png ... 42.png
    defaultProps={{ usarImagens: false, usarSfx: false, usarTrilha: false }}
  />
);
