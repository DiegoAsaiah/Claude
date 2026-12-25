import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import storyboard from '../../storyboard.json';
import { Cena } from './Cena';
import { Legenda } from './Legenda';

export type CenaDados = (typeof storyboard)[number];
export const FPS = 30;
export const TOTAL_FRAMES = storyboard[storyboard.length - 1].fim * FPS;

export const Episodio: React.FC<{ usarImagens: boolean; usarAudio: boolean }> = ({ usarImagens, usarAudio }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {storyboard.map((c) => (
      <Sequence key={c.cena} from={c.inicio * FPS} durationInFrames={(c.fim - c.inicio) * FPS} name={`Cena ${c.cena}`}>
        <Cena cena={c} usarImagens={usarImagens} />
        <Legenda narracao={c.narracao} />
        {/* Áudio por cena (opcional): public/audio/NN.mp3 com fala+SFX */}
        {usarAudio && <Audio src={staticFile(`audio/${String(c.cena).padStart(2, '0')}.mp3`)} />}
      </Sequence>
    ))}
    {usarAudio && <Audio src={staticFile('audio/trilha.mp3')} volume={0.35} />}
  </AbsoluteFill>
);
