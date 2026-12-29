// Gesten des Avatars, Maße wie in Figur.jsx
// Je Arm: Ellbogen x/y, Hand x/y. l und r sind links und rechts im Bild
export const RUHE = { l: [72, 770, 68, 930], r: [540, 770, 542, 930], kopf: 0, nick: 0 }
export const GESTEN = {
  kratzen: { r: [655, 480, 512, 150], kopf: -5, gesicht: 'oben', dauer: 3000, wackel: t => ({ r: [0, 0, Math.sin(t * 17) * 17, Math.cos(t * 17) * 9] }) },
  denker: { l: [70, 830, 385, 850], r: [545, 800, 372, 556], hand: { r: 'finger' }, kopf: 4, gesicht: 'oben', dauer: 4600, wackel: t => ({ r: [0, 0, 0, Math.sin(t * 5) * 7], kopf: Math.sin(t * 1.4) * 1.5 }) },
  winken: { r: [650, 610, 690, 350], hand: { r: 'offen' }, kopf: 3, dauer: 2400, wackel: t => ({ r: [0, 0, Math.sin(t * 11) * 62, Math.abs(Math.sin(t * 11)) * 12] }) },
  daumen: { r: [590, 815, 400, 760], hand: { r: 'daumen' }, kopf: 3, dauer: 2400, wackel: t => ({ r: [0, 0, 0, Math.sin(t * 6) * 8] }) },
  arme: { l: [62, 800, 395, 775], r: [548, 800, 215, 730], kopf: -2, dauer: 4200, wackel: t => ({ nick: Math.sin(t * 3) * 5 }) },
  uhr: { l: [55, 800, 330, 735], uhr: true, kopf: -4, nick: 14, gesicht: 'schau_l', dauer: 2600, wackel: t => ({ l: [0, 0, Math.sin(t * 5) * 5, 0] }) },
  strecken: { l: [-40, 470, 40, 170], r: [650, 470, 570, 170], nick: -8, gesicht: 'blinzel', dauer: 2300, wackel: t => ({ l: [0, 0, 0, Math.sin(t * 9) * 9], r: [0, 0, 0, Math.cos(t * 9) * 9] }) },
  tippen: { l: [70, 830, 225, 865], r: [540, 830, 385, 865], laptop: true, nick: 14, dauer: 4800, wackel: t => ({ l: [0, Math.sin(t * 17) * 9, 0, 0], r: [0, Math.sin(t * 17 + 2.4) * 9, 0, 0], nick: Math.sin(t * 3) * 4 }) },
  kaffee: { r: [590, 800, 470, 640], tasse: true, kopf: 0, dauer: 4200, wackel: t => { const s = Math.max(0, Math.sin(t * 1.55 - 0.7)); return { r: [18 * s, -40 * s, -55 * s, -125 * s], kopf: -5 * s, nick: -4 * s } } },
}
export const DAUER = Object.fromEntries(Object.entries(GESTEN).map(([k, g]) => [k, g.dauer]))
