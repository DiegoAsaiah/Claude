import { AbsoluteFill, Img, Easing, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { lerCamera } from './camera';
import type { CenaDados } from './Episodio';

const cor = (tokens: string[]) =>
  tokens.includes('TORRE') ? ['#6b4b16', '#ffb547'] : tokens.includes('BAILE') ? ['#06210a', '#39ff14'] :
  tokens.includes('BORRACHARIA') ? ['#1e1e10', '#ffe600'] : ['#0d1620', '#3fa9ff'];

export const Cena: React.FC<{ cena: CenaDados; usarImagens: boolean }> = ({ cena, usarImagens }) => {
  const f = useCurrentFrame();
  const { durationInFrames: dur, fps } = useVideoConfig();
  const cam = lerCamera(cena.camera);

  // Câmera lenta: easing que acelera na entrada e "congela" no meio.
  const ease = cam.slowmo ? Easing.bezier(0.1, 0.9, 0.2, 1) : Easing.inOut(Easing.cubic);
  const p = interpolate(f, [0, dur], [0, 1], { easing: ease, extrapolateRight: 'clamp' });

  const escala = interpolate(p, [0, 1], [cam.escalaDe, cam.escalaPara]);
  // Pulso no beat (funk ~130bpm) para o baile
  const beat = cam.pulsoBeat ? 1 + 0.03 * Math.max(0, Math.cos((f / fps) * Math.PI * 2 * (130 / 60))) ** 8 : 1;
  const x = interpolate(p, [0, 1], [-cam.dx / 2, cam.dx / 2]);
  const y = interpolate(p, [0, 1], [cam.dy / 2, -cam.dy / 2]);
  const rot = cam.pendulo ? Math.sin(f / 9) * 4 * (1 - p * 0.5) : interpolate(p, [0, 1], [-cam.rot / 2, cam.rot / 2]);

  // Tremor de impacto: forte nos primeiros 8 frames, decai, mantém resíduo.
  const decai = interpolate(f, [0, 8, 20], [1.6, 1, 0.5], { extrapolateRight: 'clamp' });
  const amp = cam.tremor * decai;
  const sx = (random(`x${cena.cena}-${f}`) - 0.5) * 2 * amp;
  const sy = (random(`y${cena.cena}-${f}`) - 0.5) * 2 * amp;

  // Cortes rápidos: troca de enquadramento a cada 0,5s
  const bloco = cam.cortesRapidos ? Math.floor(f / (fps / 2)) : 0;
  const cortesEscala = cam.cortesRapidos ? [1, 1.4, 1.15, 1.6][bloco % 4] : 1;

  const glitchOn = cam.glitch && random(`g${cena.cena}-${Math.floor(f / 3)}`) > 0.7;
  const ab = cam.aberracao + (glitchOn ? 14 : 0);
  const flash = cam.flash ? interpolate(f, [0, 3, 10], [1, 0.9, 0], { extrapolateRight: 'clamp' }) : 0;
  const [c1, c2] = cor(cena.tokens);

  const camada = (filtro: string, dx: number, blend?: 'screen') => (
    <AbsoluteFill style={{ transform: `translate(${dx}px,0)`, mixBlendMode: blend, filter: filtro, opacity: blend ? 0.22 : 1 }}>
      {usarImagens ? (
        <Img src={staticFile(`cenas/${String(cena.cena).padStart(2, '0')}.png`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <AbsoluteFill style={{ background: `linear-gradient(160deg, ${c1}, #05070a 60%, ${c2}55)`, padding: 80, justifyContent: 'center' }}>
          <div style={{ color: c2, fontFamily: 'monospace', fontSize: 120, fontWeight: 900 }}>{String(cena.cena).padStart(2, '0')}</div>
          <div style={{ color: '#ccd', fontFamily: 'monospace', fontSize: 30, marginTop: 20 }}>{cena.tokens.join(' + ')}</div>
          <div style={{ color: '#889', fontFamily: 'monospace', fontSize: 24, marginTop: 20 }}>{cena.camera}</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#000', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${x + sx}px,${y + sy}px) scale(${escala * beat * cortesEscala}) rotate(${rot}deg)` }}>
        {camada('none', 0)}
        {/* Aberração cromática: cópias vermelha e azul deslocadas */}
        {camada('sepia(1) saturate(8) hue-rotate(-50deg)', ab, 'screen')}
        {camada('sepia(1) saturate(8) hue-rotate(180deg)', -ab, 'screen')}
      </AbsoluteFill>
      {/* Grão de filme */}
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: `repeating-radial-gradient(circle at ${random(f) * 100}% ${random(f + 1) * 100}%, #fff 0 1px, transparent 1px 3px)` }} />
      {/* Vinheta */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.75))' }} />
      {glitchOn && <AbsoluteFill style={{ background: `linear-gradient(transparent ${random(f) * 80}%, rgba(255,230,0,.35) 0 ${random(f) * 80 + 4}%, transparent 0)` }} />}
      <AbsoluteFill style={{ backgroundColor: '#fff', opacity: flash }} />
    </AbsoluteFill>
  );
};
