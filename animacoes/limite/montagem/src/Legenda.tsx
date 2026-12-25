import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

// Limpa marcações do roteiro e devolve { falante, palavras[] } com pausas convertidas em peso de tempo.
export function prepararFala(narr: string) {
  const ignorar = ['—', 'SFX', 'Silêncio', 'Grito abafado'];
  if (ignorar.some((i) => narr.trim().startsWith(i))) return null;
  // Usa só a última fala quando há duas (ex.: IA + VO) - simples e legível no Shorts
  const m = narr.match(/^([A-ZÃÁÍÚÊ ]+?)(?: \([^)]*\))?: (.*)$/s);
  const falante = m ? m[1].trim() : '';
  let texto = (m ? m[2] : narr).replace(/[“”"]/g, '');
  const tokens: { w: string; peso: number; enfase: boolean }[] = [];
  for (const parte of texto.split(/\s+/)) {
    if (parte === '[/]') { if (tokens.length) tokens[tokens.length - 1].peso += 1.5; continue; }
    if (parte === '[//]') { if (tokens.length) tokens[tokens.length - 1].peso += 4; continue; }
    if (!parte || parte.startsWith('(')) continue;
    const limpo = parte.replace(/[.,!?…]/g, '');
    tokens.push({ w: parte, peso: 1, enfase: limpo.length > 1 && limpo === limpo.toUpperCase() && /[A-ZÁ-Ú]/.test(limpo) });
  }
  return { falante, tokens };
}

export const Legenda: React.FC<{ narracao: string }> = ({ narracao }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const fala = prepararFala(narracao);
  if (!fala || !fala.tokens.length) return null;
  const total = fala.tokens.reduce((s, t) => s + t.peso, 0);
  const util = durationInFrames * 0.85;
  let acc = 0;
  const cor = fala.falante === 'VO' ? '#ffffff' : fala.falante === 'IA' || fala.falante === 'VOZ' ? '#ff1e3c' : '#39ff14';

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'center', paddingTop: 1180 /* acima da UI do Shorts */ }}>
      <div style={{ width: 920, textAlign: 'center', fontFamily: 'Impact, "Arial Black", "DejaVu Sans", sans-serif', fontWeight: 900, fontSize: 74, lineHeight: 1.15, textTransform: 'uppercase' }}>
        {fala.tokens.map((t, i) => {
          const inicio = (acc / total) * util; acc += t.peso;
          const s = spring({ frame: f - inicio, fps, config: { damping: 12, stiffness: 220 } });
          const visivel = f >= inicio;
          const ativo = visivel && f < inicio + 10;
          return (
            <span key={i} style={{
              display: 'inline-block', margin: '0 10px', opacity: visivel ? 1 : 0,
              transform: `scale(${interpolate(s, [0, 1], [1.6, t.enfase ? 1.15 : 1])}) rotate(${t.enfase ? -3 : 0}deg)`,
              color: t.enfase ? '#ffe600' : ativo ? cor : '#e8ecf0',
              WebkitTextStroke: '3px #000', textShadow: '0 6px 0 #000, 0 0 24px rgba(0,0,0,.8)',
            }}>{t.w}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
