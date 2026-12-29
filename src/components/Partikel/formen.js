// Punktwolken für die Partikel. Jede Form ist ein Float32Array mit x, y, z je Punkt, ungefähr von -1 bis 1.
const zufall = (a, b) => a + Math.random() * (b - a)

export function streu(n) {
  const p = new Float32Array(n * 3)
  for (let i = 0; i < n * 3; i++) p[i] = Math.random()
  return p
}

// Zeichnet auf eine unsichtbare Leinwand und nimmt zufällige gefüllte Pixel als Punkte
function ausBild(n, b, h, malen, tiefe) {
  const c = document.createElement('canvas')
  c.width = b; c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })
  g.fillStyle = g.strokeStyle = '#fff'
  g.lineCap = g.lineJoin = 'round'
  malen(g)
  const d = g.getImageData(0, 0, b, h).data
  const voll = []
  for (let i = 0; i < b * h; i++) if (d[i * 4 + 3] > 128) voll.push(i)
  const p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const k = voll[Math.floor(Math.random() * voll.length)] || 0
    p[i * 3] = ((k % b) + Math.random()) / b * 2 - 1
    p[i * 3 + 1] = -((Math.floor(k / b) + Math.random()) / h * 2 - 1) * h / b
    p[i * 3 + 2] = zufall(-tiefe, tiefe)
  }
  return p
}

export const wort = (n, text) => ausBild(n, 1000, 300, g => {
  g.font = '700 300px "Space Grotesk", system-ui, sans-serif'
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'
  const breite = g.measureText(text).width
  g.translate(500, 255); g.scale(980 / breite, 980 / breite > 1.2 ? 1.2 : 1)
  g.fillText(text, 0, 0)
}, 0.05)

// Gehirn von vorn: Umriss und Windungen als dichte Linien, dazwischen locker gefüllt, gewölbt wie eine Halbkugel
const HIRN = ['M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z', 'M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z']
const WINDUNGEN = ['M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4', 'M17.6 6.5a3 3 0 0 0 .4-1.375', 'M6 5.125A3 3 0 0 0 6.4 6.5', 'M3.477 10.896c1.2-.9 2.8-.7 3.6.5', 'M20.523 10.896c-1.2-.9-2.8-.7-3.6.5', 'M4.033 17.484c.6-1.9 2.3-2.6 3.9-1.9', 'M19.967 17.484c-.6-1.9-2.3-2.6-3.9-1.9', 'M9.2 19.6c-.5-1.2 0-2.4 1.1-2.9', 'M14.8 19.6c.5-1.2 0-2.4-1.1-2.9', 'M8.6 8.2c-.9.3-1.5 1-1.6 2', 'M15.4 8.2c.9.3 1.5 1 1.6 2']
export function gehirn(n) {
  const linien = Math.floor(n * 0.72)
  const zeichne = (anzahl, malen) => ausBild(anzahl, 720, 720, g => { g.scale(30, 30); malen(g) }, 1)
  const a = zeichne(linien, g => { g.lineWidth = 0.42; [...HIRN, ...WINDUNGEN].forEach(d => g.stroke(new Path2D(d))) })
  const b = zeichne(n - linien, g => HIRN.forEach(d => g.fill(new Path2D(d))))
  const p = new Float32Array(n * 3)
  p.set(a); p.set(b, linien * 3)
  for (let i = 0; i < n; i++) {
    const x = p[i * 3], y = p[i * 3 + 1]
    const mitte = Math.min(Math.abs(x) / 0.12, 1) // Furche zwischen den Hälften
    const tief = Math.sqrt(Math.max(0, 1 - x * x * 1.35 - y * y * 1.2)) * (0.45 + 0.17 * mitte)
    p[i * 3 + 2] = (i % 4 ? 1 : -1) * tief + p[i * 3 + 2] * 0.03
    p[i * 3] = x * 1.12; p[i * 3 + 1] = y * 1.12
  }
  return p
}

const symbol = (n, malen) => ausBild(n, 480, 480, g => { g.lineWidth = 30; g.beginPath(); malen(g) }, 0.07)
const kreis = (g, x, y, r) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2) }

export const radar = n => symbol(n, g => {
  g.lineWidth = 16
  kreis(g, 240, 240, 215); kreis(g, 240, 240, 140); kreis(g, 240, 240, 65); g.stroke()
  g.globalAlpha = 1
  g.beginPath(); g.moveTo(240, 240); g.arc(240, 240, 215, -1.15, -0.45); g.fill()
  g.beginPath(); kreis(g, 130, 170, 20); kreis(g, 300, 345, 20); kreis(g, 105, 300, 13); g.fill()
})
export const mikro = n => symbol(n, g => {
  g.roundRect(170, 25, 140, 255, 70); g.fill()
  g.beginPath(); g.moveTo(95, 215); g.arc(240, 215, 145, Math.PI, 0, true); g.moveTo(240, 360); g.lineTo(240, 445); g.moveTo(160, 445); g.lineTo(320, 445); g.stroke()
})
export const rakete = n => symbol(n, g => {
  g.translate(240, 240); g.rotate(0.6)
  g.moveTo(0, -225); g.bezierCurveTo(95, -140, 95, 30, 60, 110); g.lineTo(-60, 110); g.bezierCurveTo(-95, 30, -95, -140, 0, -225)
  kreis(g, 0, -65, 38); g.fill('evenodd')
  g.beginPath(); g.moveTo(88, 0); g.lineTo(150, 95); g.lineTo(140, 165); g.lineTo(76, 110); g.closePath()
  g.moveTo(-88, 0); g.lineTo(-150, 95); g.lineTo(-140, 165); g.lineTo(-76, 110); g.closePath(); g.fill()
  g.beginPath(); g.moveTo(-34, 135); g.quadraticCurveTo(0, 290, 34, 135); g.closePath(); g.fill()
})
