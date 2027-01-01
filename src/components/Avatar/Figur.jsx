import { useEffect, useRef } from 'react'
import { RUHE, GESTEN } from './gesten'

// Der Avatar als Gliederpuppe: Rumpf und Köpfe sind Bilder, die Arme werden immer gezeichnet, auch im Stehen.
// Alles landet auf einer kleinen Leinwand mit einem Pixel je CSS-Pixel. So bleibt der Pixelstil überall gleich.
const RAND = 250, OBEN = 130
const KOEPFE = ['idle', 'blinzel', 'schau_l', 'schau_r', 'rede', 'oben']
const UMRISS = '#04060f', DUNKEL = '#0f1a46', HELL = '#172659'

const bild = n => { const i = new Image(); i.src = `/avatar/${n}.webp`; return i }
const strich = (g, punkte, breite, farbe) => { g.lineWidth = breite; g.strokeStyle = farbe; g.beginPath(); punkte.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke() }

// Glied, das von r1 nach r2 dünner wird
function glied(g, [x1, y1], r1, [x2, y2], r2, farbe) {
  const w = Math.atan2(y2 - y1, x2 - x1), b = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / (Math.hypot(x2 - x1, y2 - y1) || 1))))
  g.fillStyle = farbe; g.beginPath(); g.arc(x1, y1, r1, w + b, w - b + Math.PI * 2); g.arc(x2, y2, r2, w - b, w + b); g.closePath(); g.fill()
}

function arm(g, s, [ex, ey, hx, hy], uhr) {
  const w = Math.atan2(hy - ey, hx - ex), lang = Math.hypot(hx - ex, hy - ey) || 1, c = Math.cos(w), d = Math.sin(w)
  const am = z => [hx - c * z, hy - d * z] // Punkt auf dem Unterarm, z vor der Hand
  const e = [ex, ey], ende = am(Math.min(70, lang * 0.6)), plus = ([x, y], a, b) => [x + a, y + b]
  g.lineCap = 'round'
  glied(g, s, 70, e, 62, UMRISS); glied(g, e, 62, ende, 54, UMRISS)
  glied(g, s, 58, e, 50, DUNKEL); glied(g, e, 50, ende, 43, DUNKEL)
  glied(g, plus(s, -7, -9), 42, plus(e, -6, -9), 34, HELL); glied(g, plus(e, -6, -9), 34, plus(ende, -4, -9), 29, HELL)
  // Schulter geht ohne Kante in den Pullover über
  const hoch = Math.max(0, Math.min(1, (s[1] + 60 - ey) / 90))
  if (hoch > 0) { g.globalAlpha = hoch; glied(g, plus(s, s[0] < 305 ? 62 : -62, 26), 40, plus(s, 0, 4), 46, HELL); g.globalAlpha = 1 }
  // Strickmuster, läuft mit dem Arm mit
  const faden = (a, b, n) => {
    const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1
    for (let i = 1; i < n; i++) { const o = (i % 3 - 1) * 24, t = i / n; strich(g, [[a[0] + x * t - y / l * o, a[1] + y * t + x / l * o], [a[0] + x * t - y / l * (o + 20), a[1] + y * t + x / l * (o + 20)]], 9, i % 2 ? DUNKEL : '#21336f') }
  }
  faden(s, e, 6); faden(e, ende, 5)
  g.lineCap = 'butt'
  strich(g, [am(78), am(38)], 112, UMRISS); strich(g, [am(69), am(42)], 92, '#dedcd6'); strich(g, [am(69), am(60)], 92, '#a9a8a4')
  // Hand: immer dieselbe geschlossene Form
  g.save(); g.translate(hx, hy); g.rotate(w + Math.PI / 2)
  g.fillStyle = '#2a1208'; g.beginPath(); g.roundRect(-58, -62, 116, 116, 42); g.fill()
  g.fillStyle = '#e9a868'; g.beginPath(); g.roundRect(-46, -50, 92, 94, 32); g.fill()
  g.fillStyle = '#c98850'; g.beginPath(); g.roundRect(-46, 10, 92, 34, 18); g.fill()
  g.fillStyle = '#f4c48c'; g.fillRect(-26, -40, 40, 16)
  g.restore()
  if (uhr) { strich(g, [am(60), am(36)], 112, '#0a0a0a'); g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(...am(48), 25, 0, 7); g.fill() }
}

export default function Figur({ geste, gesicht, hoehe }) {
  const ref = useRef(null), stand = useRef({ geste, gesicht }), wecke = useRef(null)
  useEffect(() => { stand.current = { geste, gesicht }; wecke.current?.() }, [geste, gesicht])
  const M = hoehe / 1311, B = Math.round((610 + RAND * 2) * M), H = Math.round((1311 + OBEN) * M)

  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const b = { koepfe: bild('koepfe'), rumpf: bild('rumpf') }
    const flach = p => [...(p.l || RUHE.l), ...(p.r || RUHE.r), p.kopf || 0, p.nick || 0, p.ding ? 1 : 0, 0]
    const ist = flach(RUHE), tempo = ist.map(() => 0)
    let id = 0, vorher = 0, seit = 0, alt = null, ding = null
    let blick = [0, 0, 0], naechster = 0 // kleine Kopfbewegungen: seitlich, hoch, Neigung

    const malen = jetzt => {
      id = 0
      const dt = Math.min(0.04, (jetzt - vorher) / 1000 || 0.016); vorher = jetzt
      const { geste: name, gesicht: kopf } = stand.current, p = GESTEN[name]
      if (name !== alt) { alt = name; seit = jetzt; if (p?.ding) ding = p.ding }
      if (jetzt > naechster && !still) {
        naechster = jetzt + 1400 + Math.random() * 2600
        blick = Math.random() < 0.3 ? [0, 0, 0] : [(Math.random() - 0.5) * 26, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6]
      }
      const soll = flach(p || RUHE)
      if (p?.wackel && !still) {
        const t = (jetzt - seit) / 1000, w = p.wackel(t), an = Math.min(1, Math.max(0, t - 0.3) * 2)
        ;[...(w.l || [0, 0, 0, 0]), ...(w.r || [0, 0, 0, 0]), w.kopf || 0, w.nick || 0].forEach((v, i) => { soll[i] += v * an })
      }
      soll[8] += blick[2]; soll[9] += blick[1]; soll[11] += blick[0]
      soll.forEach((v, i) => {
        if (still) { ist[i] = v; return }
        // Weiche Feder, Kopf langsamer als Arme
        const [k, r] = i > 7 && i !== 10 ? [45, 13] : [95, 18]
        for (let n = 0; n < 2; n++) { tempo[i] += ((v - ist[i]) * k - tempo[i] * r) * dt / 2; ist[i] += tempo[i] * dt / 2 }
      })

      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, B, H)
      g.setTransform(M, 0, 0, M, RAND * M, OBEN * M)
      g.imageSmoothingQuality = 'high'; g.lineJoin = 'round'
      const hebL = Math.max(0, 775 - ist[1]) * 0.12, hebR = Math.max(0, 775 - ist[5]) * 0.12
      const atem = still ? 0 : Math.sin(jetzt / 620) * 4, lehne = (hebL - hebR) * 0.0016 + ist[8] * 0.004
      if (b.rumpf.complete && b.rumpf.naturalWidth) {
        // Beine stehen fest, der Oberkörper atmet und lehnt sich mit
        g.drawImage(b.rumpf, 0, 376, 244, 148, 0, 940, 610, 370)
        g.transform(1, 0, -lehne, 1, lehne * 960, 0); g.translate(0, atem)
        g.drawImage(b.rumpf, 0, 0, 244, 380, 0, 0, 610, 950)
      }
      g.save(); g.translate(305 + ist[11], 500 + ist[9]); g.rotate(ist[8] * Math.PI / 180); g.translate(-305, -500)
      const k = Math.max(0, KOEPFE.indexOf(kopf !== 'idle' ? kopf : p?.gesicht || 'idle'))
      if (b.koepfe.complete && b.koepfe.naturalWidth) g.drawImage(b.koepfe, k * 244, 0, 244, 220, 0, 0, 610, 550)
      g.restore()

      const da = Math.max(0, Math.min(1.05, ist[10]))
      arm(g, [98, 636 - hebL], ist.slice(0, 4), true)
      if (ding === 'tasse' && da > 0.02) {
        g.save(); g.translate(ist[6] - 30, ist[7]); g.scale(da, da)
        g.lineWidth = 22; g.strokeStyle = '#06222a'; g.beginPath(); g.arc(20, -14, 40, 0, 7); g.stroke()
        g.fillStyle = '#06222a'; g.beginPath(); g.roundRect(-128, -98, 140, 160, 16); g.fill()
        g.fillStyle = '#22d3ee'; g.beginPath(); g.roundRect(-115, -85, 114, 134, 9); g.fill()
        g.fillStyle = '#a5f3fc'; g.fillRect(-104, -72, 18, 104)
        g.restore()
      }
      arm(g, [512, 636 - hebR], ist.slice(4, 8))
      if (ding === 'laptop' && da > 0.02) {
        // klappt von unten auf
        g.save(); g.translate(305, 1040); g.scale(Math.min(1, da * 1.6), da); g.lineCap = 'round'
        g.fillStyle = '#0b0f16'; g.beginPath(); g.roundRect(-185, -226, 370, 226, 18); g.fill()
        g.fillStyle = '#aab4c2'; g.beginPath(); g.roundRect(-173, -214, 346, 202, 12); g.fill()
        g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(0, -114, 30, 0, 7); g.fill()
        strich(g, [[-205, 0], [205, 0]], 26, '#0b0f16')
        g.restore()
      }
      if (!still) id = requestAnimationFrame(malen)
    }
    const los = () => { if (!id) { vorher = performance.now(); id = requestAnimationFrame(malen) } }
    wecke.current = los
    Object.values(b).forEach(i => { i.onload = los })
    los()
    return () => { cancelAnimationFrame(id); wecke.current = null }
  }, [B, H, M])

  return <canvas ref={ref} width={B} height={H} style={{ width: B, height: H, marginLeft: -Math.round(B / 2) }} aria-hidden="true" />
}
