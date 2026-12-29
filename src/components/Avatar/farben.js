// Prüft Farbwünsche der KI: nur echte Hexwerte, und Text bleibt immer lesbar
const NAMEN = ['hintergrund', 'flaeche', 'text', 'akzent']
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const hex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
const hell = h => rgb(h).map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
export const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

export function pruefe(f) {
  if (!f || !NAMEN.every(n => /^#[0-9a-f]{6}$/i.test(f[n]))) return null
  const gruende = [f.hintergrund, f.flaeche]
  const schwach = c => Math.min(...gruende.map(g => kontrast(c, g)))
  let { text, akzent, flaeche } = f
  const pol = kontrast('#ffffff', f.hintergrund) > kontrast('#111111', f.hintergrund) ? '#ffffff' : '#111111'
  // Liegen Fläche und Hintergrund zu weit auseinander, passt kein Text auf beide
  if (schwach(pol) < 7) { flaeche = f.hintergrund; gruende[1] = flaeche }
  if (schwach(text) < 7) text = pol
  for (let i = 0; i < 10 && schwach(akzent) < 4.5; i++) akzent = hex(rgb(akzent).map((v, k) => v + (rgb(pol)[k] - v) * 0.2))
  return { hintergrund: f.hintergrund, flaeche, text, akzent }
}
