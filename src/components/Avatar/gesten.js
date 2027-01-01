// Gesten des Avatars in Pixeln des Original-Sprites (610 × 1311).
// Je Arm: Ellbogen x/y, Hand x/y. l und r sind links und rechts im Bild. Die Hände sind immer dieselben, nichts taucht plötzlich auf.
export const RUHE = { l: [70, 775, 72, 925], r: [540, 775, 538, 925] }
const auf = (x, y) => [0, 0, x, y]
export const GESTEN = {
  kratzen: { r: [655, 480, 520, 160], kopf: -4, gesicht: 'oben', dauer: 3200, wackel: t => ({ r: auf(Math.sin(t * 13) * 16, Math.cos(t * 13) * 8) }) },
  denker: { l: [70, 830, 385, 850], r: [545, 800, 372, 575], kopf: 4, gesicht: 'oben', dauer: 4600, wackel: t => ({ r: auf(0, Math.sin(t * 4) * 6), kopf: Math.sin(t * 1.4) * 1.5 }) },
  winken: { r: [650, 620, 690, 370], kopf: 3, dauer: 2600, wackel: t => ({ r: auf(Math.sin(t * 9) * 60, Math.abs(Math.sin(t * 9)) * 12) }) },
  freuen: { l: [-10, 560, 40, 330], r: [620, 560, 570, 330], nick: -6, dauer: 2000, wackel: t => ({ l: auf(0, Math.sin(t * 10) * 26), r: auf(0, Math.sin(t * 10) * 26), nick: Math.sin(t * 10) * 5 }) },
  arme: { l: [62, 805, 395, 780], r: [548, 800, 215, 735], kopf: -2, dauer: 4400, wackel: t => ({ nick: Math.sin(t * 2.4) * 5 }) },
  uhr: { l: [55, 800, 330, 740], kopf: -4, nick: 12, gesicht: 'schau_l', dauer: 2800, wackel: t => ({ l: auf(Math.sin(t * 4) * 5, 0) }) },
  strecken: { l: [-40, 470, 40, 180], r: [650, 470, 570, 180], nick: -8, gesicht: 'blinzel', dauer: 2600, wackel: t => ({ l: auf(0, Math.sin(t * 6) * 8), r: auf(0, Math.cos(t * 6) * 8) }) },
  tippen: { l: [70, 830, 225, 880], r: [540, 830, 385, 880], ding: 'laptop', nick: 12, dauer: 5000, wackel: t => ({ l: [0, Math.sin(t * 14) * 8, 0, 0], r: [0, Math.sin(t * 14 + 2.4) * 8, 0, 0], nick: Math.sin(t * 3) * 4 }) },
  kaffee: { r: [590, 800, 470, 660], ding: 'tasse', dauer: 4600, wackel: t => { const s = Math.max(0, Math.sin(t * 1.4 - 0.9)); return { r: [18 * s, -40 * s, -55 * s, -130 * s], kopf: -5 * s, nick: -4 * s } } },
}
export const DAUER = Object.fromEntries(Object.entries(GESTEN).map(([k, g]) => [k, g.dauer]))
