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

export const code = n => symbol(n, g => {
  g.lineWidth = 46
  g.moveTo(130, 120); g.lineTo(28, 240); g.lineTo(130, 360)
  g.moveTo(350, 120); g.lineTo(452, 240); g.lineTo(350, 360)
  g.moveTo(278, 90); g.lineTo(202, 390); g.stroke()
})

// Die Pixelfigur als Punkte, jeder in der Farbe seines Pixels
export async function figur(n, quelle, dunkel) {
  const bild = new Image()
  bild.src = quelle
  await bild.decode()
  const b = bild.naturalWidth, h = bild.naturalHeight
  const c = document.createElement('canvas')
  c.width = b; c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })
  g.drawImage(bild, 0, 0)
  const d = g.getImageData(0, 0, b, h).data
  const voll = []
  for (let i = 0; i < b * h; i++) if (d[i * 4 + 3] > 200) voll.push(i)
  const punkte = new Float32Array(n * 3), farben = new Float32Array(n * 4)
  for (let i = 0; i < n; i++) {
    const k = voll[Math.floor(Math.random() * voll.length)]
    punkte.set([((k % b) + Math.random()) / b * 2 - 1, -((Math.floor(k / b) + Math.random()) / h * 2 - 1) * h / b, zufall(-0.06, 0.06)], i * 3)
    // Auf Schwarz wären Haare und Pulli sonst nicht zu sehen
    const hell = v => dunkel ? Math.min(1, 0.17 + v / 255 * 1.25) : v / 255
    farben.set([hell(d[k * 4]), hell(d[k * 4 + 1]), hell(d[k * 4 + 2] * (dunkel ? 1.15 : 1)), 1], i * 4)
  }
  return { punkte, farben, hoch: h / b }
}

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
const ring = (x, y, z, r) => Array.from({ length: 49 }, (_, i) => { const w = i / 48 * Math.PI * 2; return [x + Math.cos(w) * r, y + Math.sin(w) * r, z] })
// Weiche Kurve durch ein paar Stützpunkte
const kurve = p => p.slice(1).flatMap((_, i) => {
  const [a, b, c, d] = [p[Math.max(i - 1, 0)], p[i], p[i + 1], p[Math.min(i + 2, p.length - 1)]]
  return Array.from({ length: 9 }, (_, j) => { const t = j / 8; return [0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) })
})

// Rennwagen als Drahtmodell: Dach und Haube als Kurve, quer über die Breite gezogen, dazu Räder und Heckflügel
export function auto(n) {
  const oben = kurve([[-0.98, -0.02], [-0.8, 0.09], [-0.5, 0.13], [-0.2, 0.36], [0.12, 0.4], [0.36, 0.2], [0.72, 0.1], [0.95, -0.02], [1, -0.13]])
  const halb = (x, y) => (y > 0.14 ? 0.36 - (y - 0.14) * 0.35 : 0.44) * (1 - 0.18 * Math.abs(x) ** 4)
  const linien = []
  for (const s of [-1, 1]) {
    linien.push(oben.map(([x, y]) => [x, y, s * halb(x, y)]))
    linien.push([[-0.98, -0.02], [-0.98, -0.2], [-0.8, -0.22]].map(([x, y]) => [x, y, s * 0.37]))
    linien.push([[-0.4, -0.24, s * 0.44], [0.4, -0.24, s * 0.44]], [[0.82, -0.22, s * 0.4], [1, -0.2, s * 0.36], [1, -0.13, s * 0.36]])
    linien.push([[-0.42, 0.13], [-0.18, 0.31], [0.1, 0.34], [0.3, 0.17], [-0.42, 0.13]].map(([x, y]) => [x, y, s * 0.4])) // Fenster
    linien.push([[-0.06, 0.33, s * 0.4], [-0.08, -0.22, s * 0.45]]) // Tür
    for (const x of [-0.6, 0.61]) for (const [r, z] of [[0.21, 0.45], [0.21, 0.3], [0.13, 0.46], [0.05, 0.46]]) for (let k = 0; k < (r > 0.2 ? 2 : 1); k++) linien.push(ring(x, -0.2, s * z, r - k * 0.012))
    for (const x of [-0.6, 0.61]) for (let k = 0; k < 5; k++) { const w = k / 5 * Math.PI * 2; linien.push([[x, -0.2, s * 0.46], [x + Math.cos(w) * 0.13, -0.2 + Math.sin(w) * 0.13, s * 0.46]]) }
    linien.push([[-0.86, 0.08, s * 0.24], [-0.92, 0.27, s * 0.24]])
  }
  for (let i = 0; i < oben.length; i += 5) { const [x, y] = oben[i], w = halb(x, y); linien.push([[x, y, -w], [x, y, w]]) }
  for (const z of [-0.09, 0.09]) linien.push(oben.map(([x, y]) => [x, y + 0.004, z])) // Rennstreifen
  for (const [x, y] of [[-1, 0.26], [-0.84, 0.29]]) linien.push([[x, y, -0.42], [x, y, 0.42]])
  linien.push([[-1, 0.26, -0.42], [-0.84, 0.29, -0.42]], [[-1, 0.26, 0.42], [-0.84, 0.29, 0.42]], [[1, -0.13, -0.36], [1, -0.13, 0.36]], [[1, -0.2, -0.36], [1, -0.2, 0.36]])
  const nimm = aufLinien(linien), p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    let q
    if (Math.random() < 0.86) q = nimm()
    else { const [x, y] = oben[Math.floor(Math.random() * oben.length)]; q = [x + zufall(-0.02, 0.02), y, zufall(-1, 1) * halb(x, y)] }
    p.set(q, i * 3)
  }
  return p
}

// Netz: In der Mitte einer, der Wissen weitergibt, außen herum die anderen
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
