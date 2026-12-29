import { useEffect, useRef } from 'react'
import { RUHE, GESTEN } from './gesten'

// Der Avatar als Gliederpuppe: Rumpf und Köpfe sind Bilder, bewegte Arme werden gezeichnet.
// Alle Maße in Pixeln des Original-Sprites (610 × 1311).
const M = 104 / 1311, RAND = 250, OBEN = 130
const B = Math.round((610 + RAND * 2) * M), H = Math.round((1311 + OBEN) * M)
const KOEPFE = ['idle', 'blinzel', 'schau_l', 'schau_r', 'rede', 'oben']
const SCHULTER = { l: [98, 636], r: [512, 636] }

const bild = n => { const i = new Image(); i.src = `/avatar/${n}.webp`; return i }
const strich = (g, punkte, breite, farbe) => { g.lineWidth = breite; g.strokeStyle = farbe; g.beginPath(); punkte.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke() }

function hand(g, art, x, y, winkel) {
  const RANDF = '#2a1208', HAUT = '#e9a868', DUNKEL = '#c07d48'
  const finger = (a, b, w = 30) => { strich(g, [a, b], w + 20, RANDF); strich(g, [a, b], w, HAUT) }
  g.save(); g.translate(x, y); g.rotate(winkel)
  // ab hier zeigt -y weg vom Unterarm
  if (art === 'offen') { finger([-34, -20], [-46, -84], 24); finger([-10, -26], [-14, -100], 24); finger([16, -26], [20, -98], 24); finger([38, -16], [52, -76], 24); finger([-34, 14], [-82, -14], 26) }
  if (art === 'finger') finger([-6, -20], [-26, -74], 30)
  if (art === 'daumen') { g.rotate(-winkel); finger([18, -30], [24, -82], 42) }
  g.fillStyle = RANDF; g.beginPath(); g.roundRect(-60, -52, 120, 106, 30); g.fill()
  g.fillStyle = HAUT; g.beginPath(); g.roundRect(-49, -41, 98, 84, 22); g.fill()
  g.fillStyle = DUNKEL
  if (art === 'offen') g.fillRect(-26, 14, 52, 9)
  else if (art === 'daumen') for (const i of [-20, 0, 20]) g.fillRect(-46, i, 52, 7)
  else for (const i of [-20, 4, 28]) g.fillRect(i - 5, -38, 7, 34)
  g.restore()
}

function arm(g, s, [ex, ey, hx, hy], art, uhr) {
  const w = Math.atan2(hy - ey, hx - ex), L = Math.hypot(hx - ex, hy - ey) || 1, c = Math.cos(w), d = Math.sin(w)
  const am = z => [hx - c * z, hy - d * z] // Punkt auf dem Unterarm, z vor der Hand
  const ende = Math.min(76, L * 0.6)
  strich(g, [s, [ex, ey], am(ende)], 124, '#04060f')
  strich(g, [s, [ex, ey], am(ende)], 100, '#18285c')
  strich(g, [[s[0] - 14, s[1] - 8], [ex - 14, ey - 10], [am(ende)[0] - 8, am(ende)[1] - 16]], 32, '#22377a')
  g.lineCap = 'butt'
  strich(g, [am(ende + 10), am(40)], 110, '#04060f'); strich(g, [am(ende + 2), am(44)], 92, '#eceae4')
  if (uhr) { strich(g, [am(56), am(20)], 116, '#0a0a0a'); g.lineCap = 'round' }
  g.lineCap = 'round'
  hand(g, art, hx, hy, w + Math.PI / 2)
  if (uhr) { const [x, y] = am(46); g.fillStyle = '#0a0a0a'; g.beginPath(); g.arc(x, y, 50, 0, 7); g.fill(); g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill() }
}

export default function Figur({ geste, gesicht, seite }) {
  const ref = useRef(null), stand = useRef({ geste, gesicht, seite }), wecke = useRef(null)
  useEffect(() => { stand.current = { geste, gesicht, seite }; wecke.current?.() }, [geste, gesicht, seite])

  useEffect(() => {
    const c = ref.current, g = c.getContext('2d'), dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 1))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    c.width = B * dpr; c.height = H * dpr
    const b = Object.fromEntries(['koepfe', 'rumpf', 'arme', 'links', 'rechts'].map(n => [n, bild(n)]))
    const flach = p => [...(p.l || RUHE.l), ...(p.r || RUHE.r), p.kopf || 0, p.nick || 0]
    const ist = flach(RUHE), tempo = ist.map(() => 0)
    let id = 0, vorher = 0, seit = 0, alt = null, requisit = null

    const malen = jetzt => {
      id = 0
      const dt = Math.min(0.04, (jetzt - vorher) / 1000 || 0.016); vorher = jetzt
      const { geste: name, gesicht: kopf, seite: s } = stand.current
      const p = GESTEN[name]
      if (name !== alt) { alt = name; seit = jetzt; if (p) requisit = p }
      const soll = flach(p || RUHE)
      if (p?.wackel && !still) { const t = (jetzt - seit) / 1000, w = p.wackel(t), an = Math.min(1, Math.max(0, t - 0.35) * 4); [...(w.l || [0, 0, 0, 0]), ...(w.r || [0, 0, 0, 0]), w.kopf || 0, w.nick || 0].forEach((v, i) => { soll[i] += v * an }) }
      let weit = 0
      soll.forEach((v, i) => {
        if (still) { ist[i] = v; return }
        // Feder mit leichtem Nachschwingen
        for (let k = 0; k < 2; k++) { tempo[i] += ((v - ist[i]) * 210 - tempo[i] * 22) * dt / 2; ist[i] += tempo[i] * dt / 2 }
        weit = Math.max(weit, Math.abs(v - ist[i]), Math.abs(tempo[i]) / 20)
      })
      if (!p && weit < 3) { flach(RUHE).forEach((v, i) => { ist[i] = v; tempo[i] = 0 }); requisit = null }

      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height)
      g.setTransform(M * dpr, 0, 0, M * dpr, RAND * M * dpr, OBEN * M * dpr)
      g.imageSmoothingQuality = 'high'; g.lineCap = g.lineJoin = 'round'
      const ruht = !requisit
      if (ruht && (s === 'links' || s === 'rechts')) {
        const i = b[s], w = 1311 * 124 / 240
        if (i.complete) g.drawImage(i, 305 - w / 2, 0, w, 1311)
        return
      }
      if (b.rumpf.complete) g.drawImage(b.rumpf, 0, 0, 610, 1311)
      const neigung = ist[8] * Math.PI / 180
      g.save(); g.translate(305, 500 + ist[9]); g.rotate(neigung); g.translate(-305, -500)
      const k = Math.max(0, KOEPFE.indexOf(kopf !== 'idle' ? kopf : p?.gesicht || 'idle'))
      if (b.koepfe.complete) g.drawImage(b.koepfe, k * 244, 0, 244, 220, 0, 0, 610, 550)
      g.restore()
      if (ruht) { if (b.arme.complete) g.drawImage(b.arme, 0, 0, 610, 1311) }
      else {
        const r = requisit
        arm(g, SCHULTER.l, ist.slice(0, 4), r.hand?.l || 'faust', r.uhr)
        if (r.tasse && p) {
          const [x, y] = ist.slice(6, 8)
          g.lineWidth = 22; g.strokeStyle = '#06222a'; g.beginPath(); g.arc(x - 10, y - 14, 40, 0, 7); g.stroke()
          g.fillStyle = '#06222a'; g.beginPath(); g.roundRect(x - 158, y - 98, 140, 160, 16); g.fill()
          g.fillStyle = '#22d3ee'; g.beginPath(); g.roundRect(x - 145, y - 85, 114, 134, 9); g.fill()
          g.fillStyle = '#a5f3fc'; g.fillRect(x - 134, y - 72, 18, 104)
        }
        arm(g, SCHULTER.r, ist.slice(4, 8), r.hand?.r || 'faust')
        if (r.laptop && p) {
          g.fillStyle = '#0b0f16'; g.beginPath(); g.roundRect(120, 800, 370, 226, 18); g.fill()
          g.fillStyle = '#aab4c2'; g.beginPath(); g.roundRect(132, 812, 346, 202, 12); g.fill()
          g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(305, 912, 30, 0, 7); g.fill()
          strich(g, [[100, 1034], [510, 1034]], 26, '#0b0f16')
        }
      }
      if ((p && !still) || !ruht) id = requestAnimationFrame(malen)
    }
    const los = () => { if (!id) { vorher = performance.now(); id = requestAnimationFrame(malen) } }
    wecke.current = los
    Object.values(b).forEach(i => { i.onload = los })
    los()
    return () => { cancelAnimationFrame(id); wecke.current = null }
  }, [])

  return <canvas ref={ref} className="ava-atmet" style={{ width: B, height: H, marginLeft: -B / 2 }} aria-hidden="true" />
}
