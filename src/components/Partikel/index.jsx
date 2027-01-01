import { useEffect, useRef } from 'react'
import { streu, wort, gehirn, netz, aura, kreislauf } from './formen'

// Tausende Punkte im Hintergrund, die beim Scrollen Formen bilden.
// Bereiche mit data-formen="name,hirn" sagen, welche Form wann dran ist. Dazwischen schweben die Punkte frei.
// Das Umformen rechnet die Grafikkarte, hier wird nur der Scrollstand übergeben.
const VERTEX = `
attribute vec3 a, b; attribute vec4 r;
uniform float mische, zeit, scroll, dpr, hell; uniform vec2 fenster, maus; uniform vec4 lageA, lageB; uniform vec4 artA, artB; uniform float botA, botB;
varying float vAlpha; varying float vTon;
vec3 dreh(vec3 p, float w) { float c = cos(w), s = sin(w); return vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x); }
vec4 ort(vec3 p, vec4 lage, vec4 art) {
  if (art.x < 0.5) {
    float nah = 0.25 + 0.75 * p.z;
    vec2 q = fract(p.xy + vec2(zeit * 0.004 * (r.x - 0.5), zeit * 0.006 * nah + scroll * 0.00022 * nah));
    return vec4((q - 0.5) * fenster * 1.08, nah, mix(0.12, 0.4, nah * nah));
  }
  vec3 q = dreh(p, art.y);
  float cn = cos(art.z), sn = sin(art.z);
  q = vec3(q.x, cn * q.y - sn * q.z, sn * q.y + cn * q.z);
  q += 0.012 * vec3(sin(zeit * 1.3 + r.x * 40.0), cos(zeit * 1.1 + r.y * 40.0), 0.0);
  float tiefe = 1.0 / (1.0 - q.z * 0.22);
  return vec4(lage.xy + q.xy * lage.z * tiefe, 0.75 + 0.5 * q.z, lage.w * mix(0.22, 1.0, smoothstep(-0.55, 0.45, q.z)));
}
void main() {
  float m = smoothstep(r.z * 0.4, r.z * 0.4 + 0.6, mische);
  vec4 va = ort(a, lageA, artA), vb = ort(b, lageB, artB);
  vec4 v = mix(va, vb, m);
  // Jeder Punkt bleibt auf dem Weg zum Avatar hell und verblasst einzeln, kurz bevor er in der Aura ankommt
  if (botB > 0.5) v.w = mix(va.w, vb.w, smoothstep(0.6, 0.97, m));
  else if (botA > 0.5) v.w = mix(vb.w, va.w, smoothstep(0.6, 0.97, 1.0 - m));
  float bogen = sin(m * 3.14159);
  v.xy += bogen * (r.xy - 0.5) * min(fenster.x, fenster.y) * 0.55;
  vec2 weg = v.xy - maus; float d = length(weg);
  v.xy += weg / max(d, 1.0) * 46.0 * smoothstep(130.0, 0.0, d);
  gl_Position = vec4(v.xy / fenster * 2.0, 0.0, 1.0);
  gl_PointSize = mix(artA.w, artB.w, m) * (1.5 + r.w * 1.9) * (0.7 + v.z * 0.6) * dpr * (1.0 + bogen * 0.5);
  vTon = r.y;
  vAlpha = v.w * (0.55 + 0.45 * sin(zeit * (0.6 + r.w) + r.x * 30.0)) * hell;
}`
const FRAGMENT = `
precision mediump float; varying float vAlpha; varying float vTon; uniform vec3 farbe1, farbe2;
void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(mix(farbe1, farbe2, step(0.78, vTon)), 1.0) * vAlpha * smoothstep(0.5, 0.18, d); }`

const DUNKEL = { farbe1: [0.13, 0.83, 0.93], farbe2: [1, 1, 1], hell: 1 }
const HELL = { farbe1: [0.02, 0.42, 0.53], farbe2: [0.05, 0.1, 0.2], hell: 0.85 }

function starteWebGL(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' })
  if (!gl) return null
  const prog = gl.createProgram()
  for (const [typ, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const s = gl.createShader(typ)
    gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.enable(gl.BLEND)
  const u = Object.fromEntries(['mische', 'zeit', 'scroll', 'dpr', 'hell', 'fenster', 'maus', 'lageA', 'lageB', 'artA', 'artB', 'botA', 'botB', 'farbe1', 'farbe2'].map(k => [k, gl.getUniformLocation(prog, k)]))
  const puffer = daten => { const p = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, p); gl.bufferData(gl.ARRAY_BUFFER, daten, gl.STATIC_DRAW); return p }
  const binde = (name, p, groesse) => { const o = gl.getAttribLocation(prog, name); gl.bindBuffer(gl.ARRAY_BUFFER, p); gl.enableVertexAttribArray(o); gl.vertexAttribPointer(o, groesse, gl.FLOAT, false, 0, 0) }
  return { gl, u, puffer, binde }
}

export default function Partikel({ istDunkel }) {
  const ref = useRef(null)
  const farben = useRef(DUNKEL)
  useEffect(() => { farben.current = istDunkel ? DUNKEL : HELL }, [istDunkel])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const w = starteWebGL(canvas)
    if (!w) return
    const { gl, u, puffer, binde } = w
    const wurzel = document.documentElement
    const anzahl = window.innerWidth < 700 ? 5000 : 17000
    const formen = { streu: puffer(streu(anzahl)) }
    const zufall = new Float32Array(anzahl * 4).map(() => Math.random())
    binde('r', puffer(zufall), 4)

    let id = 0, aktiv = true, breite = 0, hoehe = 0, dpr = 1, marken = [], stand = window.scrollY, paar = '', sog = 0
    const maus = { x: 1e5, y: 1e5 }

    const messen = () => {
      const altB = breite, altH = hoehe
      breite = document.documentElement.clientWidth; hoehe = window.innerHeight
      if (breite !== altB || hoehe !== altH) {
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = breite * dpr; canvas.height = hoehe * dpr
        gl.viewport(0, 0, canvas.width, canvas.height)
      }
      const frei = { form: 'streu' }
      marken = [{ y: -1e6, ...frei }]
      document.querySelectorAll('[data-formen]').forEach(el => {
        const r = el.getBoundingClientRect(), y0 = r.top + window.scrollY, L = Math.max(r.height - hoehe, 1)
        const liste = el.dataset.formen.split(',')
        const worte = [...el.querySelectorAll('[data-wort]')]
        marken.push({ y: y0 - hoehe * 0.75, ...frei })
        let w = 0
        liste.forEach((form, k) => {
          const m = { form, el, wort: form === 'bot' ? null : worte[w++] }
          marken.push({ y: y0 + L * (k + (form === 'bot' ? 0.42 : 0.1)) / liste.length, ...m }, { y: y0 + L * (k + (form === 'bot' ? 0.52 : 0.74)) / liste.length, ...m })
        })
        marken.push({ y: y0 + L + hoehe * 0.55, ...frei })
      })
      marken.push({ y: 1e9, ...frei })
    }

    // Mitte, Größe und Deckkraft einer Form im Fenster
    const lage = m => {
      const klein = Math.min(breite * 0.33, hoehe * 0.28, 340)
      if (m.form === 'streu') return [0, 0, 1, 1]
      // solange der Bereich noch nicht oder nicht mehr steht, wandert die Form mit ihm
      const r = m.el.getBoundingClientRect()
      const versatz = r.top > 0 ? r.top : Math.min(0, r.bottom - hoehe)
      if (m.form === 'bot') {
        // genau um den Avatar, egal wo er gerade steht. Dort werden die Punkte fast durchsichtig und gehen in sein Leuchten über
        const f = document.querySelector('.ava-figur')?.getBoundingClientRect()
        return f ? [f.left + f.width / 2 - breite / 2, hoehe / 2 - f.top - f.height / 2, f.height / 2.13, anzahl > 9000 ? 0.035 : 0.09] : [breite / 2 - 51, 58 - hoehe / 2, 49, 0.05]
      }
      if (m.form === 'netz') return [0, hoehe * 0.09 - versatz, klein, 0.95]
      if (m.form === 'name') return [0, hoehe * 0.06 - versatz, Math.min(breite * 0.43, 720), 1]
      return [0, hoehe * 0.09 - versatz, klein, 1]
    }

    const malen = ms => {
      if (!aktiv) return
      id = requestAnimationFrame(malen)
      if (document.hidden) return
      stand += (window.scrollY - stand) * 0.14
      let i = 1
      while (marken[i].y <= stand) i++
      const A = marken[i - 1], B = marken[i]
      const mische = A.form === B.form ? 0 : (stand - A.y) / (B.y - A.y)
      const da = f => formen[f] ? f : 'streu'
      if (paar !== da(A.form) + da(B.form)) { paar = da(A.form) + da(B.form); binde('a', formen[da(A.form)], 3); binde('b', formen[da(B.form)], 3) }
      const worte = new Map()
      for (const m of marken) if (m.wort) worte.set(m.wort, 0)
      if (A.wort) worte.set(A.wort, A.form === B.form ? 1 : Math.max(0, 1 - mische * 3))
      if (B.wort && B.wort !== A.wort) worte.set(B.wort, Math.max(0, mische * 3 - 2))
      worte.forEach((v, el) => { if (el.style.opacity !== String(v)) { el.style.opacity = v; el.style.transform = `translateY(${(1 - v) * 24}px)` } })

      const amBot = (B.form === 'bot' ? mische : 0) + (A.form === 'bot' ? 1 - mische : 0)
      if (sog !== amBot) { sog = amBot; wurzel.style.setProperty('--sog', (amBot * amBot * (3 - 2 * amBot)).toFixed(2)) }

      const f = farben.current, s = ms / 1000
      const dreh = { hirn: Math.sin(s * 0.45) * 0.6, name: Math.sin(s * 0.6) * 0.16, netz: s * 0.35, bot: 0 }
      const art = m => [m.form === 'streu' ? 0 : 1, dreh[m.form] ?? Math.sin(s * 0.6) * 0.35, m.form === 'netz' ? 0.25 : 0, m.form === 'bot' ? 0.55 : 1]
      // Text neben und über den Punkten bleibt lesbar: frei schwebend sind sie zart
      gl.blendFunc(gl.ONE, f === DUNKEL ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(u.mische, mische); gl.uniform1f(u.zeit, s); gl.uniform1f(u.scroll, stand); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.hell, f.hell)
      gl.uniform2f(u.fenster, breite, hoehe); gl.uniform2f(u.maus, maus.x, maus.y)
      gl.uniform1f(u.botA, A.form === 'bot' ? 1 : 0); gl.uniform1f(u.botB, B.form === 'bot' ? 1 : 0)
      gl.uniform4fv(u.lageA, lage(A)); gl.uniform4fv(u.lageB, lage(B)); gl.uniform4fv(u.artA, art(A)); gl.uniform4fv(u.artB, art(B))
      gl.uniform3fv(u.farbe1, f.farbe1); gl.uniform3fv(u.farbe2, f.farbe2)
      gl.drawArrays(gl.POINTS, 0, anzahl)
    }

    const bewegt = e => { if (e.pointerType === 'mouse') { maus.x = e.clientX - breite / 2; maus.y = hoehe / 2 - e.clientY } }
    const beobachter = new ResizeObserver(messen)
    const weg = e => { e.preventDefault(); aktiv = false; cancelAnimationFrame(id) }
    messen()
    beobachter.observe(document.body)
    window.addEventListener('resize', messen)
    window.addEventListener('pointermove', bewegt, { passive: true })
    canvas.addEventListener('webglcontextlost', weg)
    id = requestAnimationFrame(malen)

    // Formen erst rechnen, wenn die Seite steht
    const spaeter = setTimeout(async () => {
      for (const [name, mach] of Object.entries({ hirn: gehirn, netz, bot: aura, kreis: kreislauf })) {
        await new Promise(f => setTimeout(f, 60))
        if (aktiv) formen[name] = puffer(mach(anzahl))
      }
      await document.fonts?.load('700 300px "Space Grotesk"').catch(() => {})
      if (aktiv) formen.name = puffer(wort(anzahl, 'EERAJ'))
    }, 300)

    return () => {
      aktiv = false; cancelAnimationFrame(id); clearTimeout(spaeter); wurzel.style.removeProperty('--sog'); beobachter.disconnect()
      window.removeEventListener('resize', messen); window.removeEventListener('pointermove', bewegt); canvas.removeEventListener('webglcontextlost', weg)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="partikel" />
}
