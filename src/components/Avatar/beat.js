// Kleiner Beat aus dem Browser: vier Takte, jedes Mal leicht anders. Gibt eine Stopp-Funktion zurück.
const AKKORDE = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]]
const hz = n => 440 * 2 ** ((n - 69) / 12)

export function spieleBeat(fertig) {
  const ctx = new AudioContext()
  const aus = ctx.createGain(); aus.gain.value = 0.35; aus.connect(ctx.destination)
  const sech = 60 / 86 / 4
  const start = ctx.currentTime + 0.08
  const rausch = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate)
  rausch.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1 })

  const ton = (zeit, frei, laenge, laut, form, ziel) => {
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = form; o.frequency.setValueAtTime(frei, zeit)
    if (ziel) o.frequency.exponentialRampToValueAtTime(ziel, zeit + laenge * 0.6)
    g.gain.setValueAtTime(0.0001, zeit); g.gain.exponentialRampToValueAtTime(laut, zeit + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, zeit + laenge)
    o.connect(g).connect(aus); o.start(zeit); o.stop(zeit + laenge)
  }
  const zisch = (zeit, laenge, laut, ab) => {
    const q = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
    q.buffer = rausch; f.type = 'highpass'; f.frequency.value = ab
    g.gain.setValueAtTime(laut, zeit); g.gain.exponentialRampToValueAtTime(0.0001, zeit + laenge)
    q.connect(f).connect(g).connect(aus); q.start(zeit); q.stop(zeit + laenge)
  }

  for (let s = 0; s < 64; s++) {
    const takt = Math.floor(s / 16), p = s % 16
    const zeit = start + s * sech + (s % 2 ? sech * 0.22 : 0) // Swing
    if (p === 0 || p === 10 || (p === 7 && Math.random() > 0.5)) ton(zeit, 130, 0.3, 0.9, 'sine', 42)
    if (p === 4 || p === 12) { zisch(zeit, 0.18, 0.5, 1400); ton(zeit, 190, 0.1, 0.3, 'triangle', 120) }
    if (p % 2 === 0 || Math.random() > 0.8) zisch(zeit, 0.045, p % 4 ? 0.13 : 0.2, 7500)
    if (p === 0 || p === 6) AKKORDE[takt].forEach(n => ton(zeit, hz(n), p ? 0.5 : 1, 0.11, 'triangle'))
    if ([0, 3, 10].includes(p)) ton(zeit, hz(AKKORDE[takt][0] - 24), 0.32, 0.5, 'sine')
    if (p % 4 === 2 && Math.random() > 0.35) ton(zeit, hz(AKKORDE[takt][Math.floor(Math.random() * 4)] + 12), 0.35, 0.12, 'square')
  }
  let zu = false
  const stopp = () => { if (zu) return; zu = true; clearTimeout(id); ctx.close(); fertig() }
  const id = setTimeout(stopp, (64 * sech + 0.8) * 1000)
  return stopp
}
