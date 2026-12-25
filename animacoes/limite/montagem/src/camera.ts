// Converte o texto livre da coluna "Câmera 2.5D" em parâmetros de animação.
export type Camera = {
  escalaDe: number; escalaPara: number;
  dx: number; dy: number;        // deslocamento total em px (pan/tilt/tracking)
  rot: number;                   // rotação total (graus) ou amplitude pendular
  pendulo: boolean;
  tremor: number;                // amplitude do shake em px
  slowmo: boolean;               // câmera lenta: easing que "segura" o meio
  glitch: boolean;
  cortesRapidos: boolean;
  flash: boolean;
  aberracao: number;             // px de RGB split
  pulsoBeat: boolean;
};

export function lerCamera(txt: string): Camera {
  const t = txt.toLowerCase();
  const c: Camera = { escalaDe: 1.05, escalaPara: 1.12, dx: 0, dy: 0, rot: 0, pendulo: false, tremor: 0,
    slowmo: false, glitch: false, cortesRapidos: false, flash: false, aberracao: 2, pulsoBeat: false };
  const pct = t.match(/(\d+)%→(\d+)%/);
  if (pct) { c.escalaDe = +pct[1] / 100; c.escalaPara = +pct[2] / 100; }
  else if (t.includes('zoom-out') || t.includes('afastando')) { c.escalaDe = 1.3; c.escalaPara = 1.0; }
  else if (t.includes('push-in rápido') || t.includes('zoom de impacto')) { c.escalaDe = 1.0; c.escalaPara = 1.35; }
  else if (t.includes('macro')) { c.escalaDe = 1.3; c.escalaPara = 1.5; }
  else if (t.includes('estático')) { c.escalaDe = 1.05; c.escalaPara = 1.05; }
  if (t.includes('tilt-up') || t.includes('crane up') || t.includes('tracking vertical')) c.dy = 260;
  if (t.includes('pan vertical para baixo') || t.includes('descendente') || t.includes('crane down')) c.dy = -260;
  if (t.includes('lateral') || t.includes('whip-pan')) c.dx = t.includes('whip') ? 600 : 180;
  if (t.includes('orbit')) { c.dx = 140; c.rot = 3; }
  if (t.includes('rotação')) c.rot = 4;
  if (t.includes('pendular')) c.pendulo = true;
  if (t.includes('shake forte') || t.includes('tremor')) c.tremor = 18;
  else if (t.includes('shake progressivo')) c.tremor = 10;
  else if (t.includes('shake') ) c.tremor = 6;
  if (t.includes('slow-mo')) c.slowmo = true;
  if (t.includes('glitch')) c.glitch = true;
  if (t.includes('cortes rápidos')) c.cortesRapidos = true;
  if (t.includes('flash')) c.flash = true;
  if (t.includes('aberração')) c.aberracao = 10;
  if (t.includes('beat')) c.pulsoBeat = true;
  return c;
}
