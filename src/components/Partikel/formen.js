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

// Kreislauf aus drei Pfeilen: immer wieder die nächste Runde
export const kreislauf = n => ausBild(n, 720, 720, g => {
  g.translate(360, 360); g.lineCap = 'butt'
  for (let i = 0; i < 3; i++) {
    g.lineWidth = 62
    g.beginPath(); g.arc(0, 0, 262, 0.12, 1.52); g.stroke()
    g.save(); g.rotate(1.5); g.beginPath(); g.moveTo(174, 0); g.lineTo(350, 0); g.lineTo(256, 122); g.fill(); g.restore()
    g.rotate(Math.PI * 2 / 3)
  }
}, 0.09)

// Aura: ein schmaler Saum um den Umriss des Avatars. Figur ist 320 von 400 Pixeln hoch und steht mittig
export const aura = n => ausBild(n, 300, 400, g => {
  const figur = () => { g.beginPath(); g.ellipse(150, 103, 47, 65, 0, 0, 7); g.roundRect(78, 168, 144, 116, 34); g.roundRect(104, 262, 92, 98, 8) }
  g.lineWidth = 34; figur(); g.stroke(); g.fill()
  g.globalCompositeOperation = 'destination-out'; figur(); g.fill()
}, 0.02)

// Punkte gleichmäßig auf Linienzügen verteilen
function aufLinien(linien) {
  const stuecke = []
  let summe = 0
  for (const l of linien) for (let i = 1; i < l.length; i++) {
    const a = l[i - 1], b = l[i]
    summe += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    stuecke.push([a, b, summe])
  }
  return () => {
    const w = Math.random() * summe
    let u = 0, o = stuecke.length - 1
    while (u < o) { const m = (u + o) >> 1; if (stuecke[m][2] < w) u = m + 1; else o = m }
    const [a, b] = stuecke[u], t = Math.random()
    return [0, 1, 2].map(k => a[k] + (b[k] - a[k]) * t + zufall(-0.006, 0.006))
  }
}

// Netz: In der Mitte einer, außen herum die Kunden
export function netz(n) {
  const knoten = Array.from({ length: 30 }, (_, i) => { const y = 1 - 2 * (i + 0.5) / 30, r = Math.sqrt(1 - y * y), w = i * 2.39996; return [r * Math.cos(w), y, r * Math.sin(w)] })
  const linien = []
  knoten.forEach((a, i) => {
    if (i % 2) linien.push([[0, 0, 0], a])
    knoten.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).sort((x, y) => x[0] - y[0]).slice(1, 4).forEach(([, j]) => { if (j > i) linien.push([a, knoten[j]]) })
  })
  const nimm = aufLinien(linien), p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const w = Math.random()
    if (w < 0.5) { p.set(nimm(), i * 3); continue }
    const [m, r] = w < 0.62 ? [[0, 0, 0], 0.17] : [knoten[Math.floor(Math.random() * 30)], 0.062]
    const u = zufall(-1, 1), a = zufall(0, 6.2832), s = Math.sqrt(1 - u * u), t = r * Math.cbrt(Math.random())
    p.set([m[0] + s * Math.cos(a) * t, m[1] + u * t, m[2] + s * Math.sin(a) * t], i * 3)
  }
  return p
}
