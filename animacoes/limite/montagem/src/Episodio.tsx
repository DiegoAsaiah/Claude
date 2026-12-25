import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import storyboard from '../../storyboard.json';
import tempos from '../../narracao_tempos.json';
import { Cena } from './Cena';
import { Legenda } from './Legenda';

export type CenaDados = (typeof storyboard)[number];
export const FPS = 30;
export const TOTAL_FRAMES = storyboard[storyboard.length - 1].fim * FPS;

export const Episodio: React.FC<{ usarImagens: boolean; usarSfx: boolean; usarTrilha: boolean }> = ({ usarImagens, usarSfx, usarTrilha }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {storyboard.map((c) => (
      <Sequence key={c.cena} from={c.inicio * FPS} durationInFrames={(c.fim - c.inicio) * FPS} name={`Cena ${c.cena}`}>
        <Cena cena={c} usarImagens={usarImagens} />
      </Sequence>
    ))}
    {/* Legendas seguem o tempo real da fala na narração única */}
    {storyboard.map((c) => {
      const t = (tempos as Record<string, number[]>)[String(c.cena)];
      if (!t) return null;
      const de = Math.round(t[0] * FPS), ate = Math.round(t[1] * FPS);
      return (
        <Sequence key={`leg${c.cena}`} from={de} durationInFrames={Math.max(1, ate - de)} name={`Legenda ${c.cena}`}>
          <Legenda narracao={c.narracao} />
        </Sequence>
      );
    })}
    {storyboard.map((c) => (
      <Sequence key={`sfx${c.cena}`} from={c.inicio * FPS} durationInFrames={(c.fim - c.inicio) * FPS}>
        {/* SFX por cena (opcional): public/audio/sfx/NN.mp3 */}
        {usarSfx && <Audio src={staticFile(`audio/sfx/${String(c.cena).padStart(2, '0')}.mp3`)} />}
      </Sequence>
    ))}
    <Audio src={staticFile('audio/narracao_alinhada.wav')} />
    {usarTrilha && <Audio src={staticFile('audio/trilha.mp3')} volume={0.3} />}
  </AbsoluteFill>
);
