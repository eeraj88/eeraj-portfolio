import { useState, useEffect } from 'react'

// Yuki und Yuna reichen ihm höchstens bis zum Pulloverbund, Mizu ist die kleinste. Breite gehend / sitzend im Verhältnis zur Höhe
const KATZEN = {
  yuki: { h: 40, geht: 130 / 170, sitzt: 130 / 170 },
  yuna: { h: 39, geht: 161 / 130, sitzt: 130 / 170 },
  mizu: { h: 30, geht: 113 / 170, sitzt: 113 / 170 },
}
const TEMPO = 70 // Pixel pro Sekunde
const ruhig = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Katze({ name, von, bis, start = 0, ende }) {
  const [da, setDa] = useState(ruhig)
  const k = KATZEN[name]
  const sitzt = da && !ende
  const breite = k.h * (sitzt ? k.sitzt : k.geht)
  return (
    <i className={`ava-katze${sitzt ? '' : ' geht'}`} onAnimationEnd={e => { if (e.animationName === 'katzeWeg') { setDa(true); ende?.() } }}
      style={{ height: k.h, width: breite, left: bis - breite, '--von': `${von - bis}px`, '--dauer': `${(bis - von) / TEMPO}s`, '--start': `${start}s`, backgroundImage: `url(/lauf/${name}${sitzt ? '_sitz' : ''}.webp)` }} />
  )
}

// Alle drei kommen nacheinander rein und setzen sich neben ihn
export function DreiKatzen({ x }) {
  const von = Math.max(-70, x - 380)
  return (
    <div aria-hidden="true">
      <Katze name="yuki" von={von} bis={x - 4} />
      <Katze name="yuna" von={von} bis={x - 39} start={0.9} />
      <Katze name="mizu" von={von} bis={x - 74} start={1.9} />
    </div>
  )
}

// Höchstens einmal pro Besuch spaziert eine zufällige Katze unten durchs Bild
export function Spaziergang({ frei }) {
  const [name, setName] = useState(null)
  useEffect(() => {
    if (!frei || ruhig() || sessionStorage.getItem('avatar_katze')) return
    const id = setTimeout(() => {
      sessionStorage.setItem('avatar_katze', '1')
      setName(Object.keys(KATZEN)[Math.floor(Math.random() * 3)])
    }, 25000 + Math.random() * 30000)
    return () => clearTimeout(id)
  }, [frei])
  if (!name) return null
  const w = document.documentElement.clientWidth
  return <div aria-hidden="true"><Katze name={name} von={-10} bis={w + 80} ende={() => setName(null)} /></div>
}
