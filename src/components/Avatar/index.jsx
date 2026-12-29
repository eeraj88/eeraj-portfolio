import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import { useLanguage } from '../../Context/LanguageContext'
import { texte } from './texte'
import './avatar.css'

const Roentgen = lazy(() => import('./Roentgen'))

const BREITE = 70
const LAUF = [1, 3, 2, 3]
const TEMPO = 420 // Pixel pro Sekunde
const warte = ms => new Promise(r => setTimeout(r, ms))
const ruhig = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const heim = () => document.documentElement.clientWidth - BREITE - 20

const stilSetzen = name => {
  if (name === 'original') delete document.documentElement.dataset.stil
  else document.documentElement.dataset.stil = name
}

// Neben das Ziel stellen, damit die Sprechblase nichts verdeckt. Ohne Platz: rechts unten
const platzNeben = r => {
  const blase = 380
  if (r.right + blase + 12 <= window.innerWidth) return r.right + blase / 2 + 12 - BREITE / 2
  if (r.left - blase - 12 >= 0) return r.left - blase / 2 - 12 - BREITE / 2
  return heim()
}

export default function Avatar() {
  const { language } = useLanguage()
  const t = texte[language]
  const [ansicht, setAnsicht] = useState('zu') // zu, menue, tour, profil, stil, roentgen
  const [satz, setSatz] = useState('')
  const [getippt, setGetippt] = useState(0)
  const [x, setX] = useState(heim)
  const [dauer, setDauer] = useState(0)
  const [richtung, setRichtung] = useState(null)
  const [bild, setBild] = useState(0)
  const [daumen, setDaumen] = useState(false)
  const [schritt, setSchritt] = useState(0)
  const [licht, setLicht] = useState(null)
  const [stimme, setStimme] = useState(false)
  const [kopiert, setKopiert] = useState(false)
  const [stil, setStil] = useState('original')
  const [blitz, setBlitz] = useState(false)
  const xRef = useRef(x)
  const lauf = useRef(0)
  const zielEl = useRef(null)

  // Bilder vorladen, damit der erste Schritt nicht flackert
  useEffect(() => {
    ['left_1', 'left_2', 'left_3', 'right_1', 'right_2', 'right_3', 'daumen'].forEach(n => { new Image().src = `/avatar/${n}.webp` })
  }, [])

  const sprich = useCallback((txt, laut) => {
    setSatz(txt); setGetippt(ruhig() ? txt.length : 0)
    window.speechSynthesis?.cancel()
    if (laut && window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(txt)
      u.lang = language === 'de' ? 'de-DE' : 'en-US'
      window.speechSynthesis.speak(u)
    }
  }, [language])

  useEffect(() => {
    if (getippt >= satz.length) return
    const id = setTimeout(() => setGetippt(g => g + 2), 22)
    return () => clearTimeout(id)
  }, [getippt, satz])

  const geh = useCallback(async ziel => {
    const nr = ++lauf.current
    const nach = Math.max(12, Math.min(ziel, heim()))
    const weg = nach - xRef.current
    xRef.current = nach
    if (Math.abs(weg) < 6 || ruhig()) { setDauer(0); setX(nach); setRichtung(null); return true }
    const ms = Math.max(350, Math.abs(weg) / TEMPO * 1000)
    setRichtung(weg < 0 ? 'left' : 'right'); setDauer(ms); setX(nach)
    await warte(ms)
    if (nr !== lauf.current) return false
    setRichtung(null)
    return true
  }, [])

  useEffect(() => {
    if (!richtung) return
    const id = setInterval(() => setBild(b => b + 1), 120)
    return () => clearInterval(id)
  }, [richtung])

  useEffect(() => {
    const neu = () => { lauf.current++; setRichtung(null); setDauer(0); xRef.current = heim(); setX(heim()) }
    window.addEventListener('resize', neu)
    return () => window.removeEventListener('resize', neu)
  }, [])

  // Kurz ansprechen, einmal pro Besuch
  useEffect(() => {
    if (sessionStorage.getItem('avatar_hallo')) return
    const lock = window.innerWidth < 640 ? t.lock[1] : t.lock.join(' ')
    const id = setTimeout(() => { sessionStorage.setItem('avatar_hallo', '1'); setSatz(s => s || lock); setGetippt(999) }, 5000)
    const weg = setTimeout(() => setSatz(s => s === lock ? '' : s), 13000)
    return () => { clearTimeout(id); clearTimeout(weg) }
  }, [t])

  // Scheinwerfer folgt dem Ziel beim Scrollen
  useEffect(() => {
    if (ansicht !== 'tour') return
    let id
    const folgen = () => {
      const r = zielEl.current?.getBoundingClientRect()
      if (r) setLicht({ top: r.top - 10, left: r.left - 10, width: r.width + 20, height: r.height + 20 })
      id = requestAnimationFrame(folgen)
    }
    folgen()
    return () => cancelAnimationFrame(id)
  }, [ansicht])

  const zeig = async (nr, laut = stimme) => {
    const [wahl, txt] = t.tour[nr]
    const el = document.querySelector(wahl)
    setSchritt(nr); setDaumen(false); zielEl.current = el
    if (el) {
      const r = el.getBoundingClientRect()
      window.scrollTo({ top: r.top + window.scrollY - 90, behavior: ruhig() ? 'instant' : 'smooth' })
      sprich(txt, laut)
      await geh(platzNeben(r))
    } else sprich(txt, laut)
    if (nr === t.tour.length - 1) setDaumen(true)
  }

  const schliessen = useCallback(() => {
    window.speechSynthesis?.cancel()
    setAnsicht('zu'); setSatz(''); setDaumen(false); setLicht(null); zielEl.current = null
    geh(heim())
  }, [geh])

  const menue = () => { setLicht(null); zielEl.current = null; setDaumen(false); setAnsicht('menue'); sprich(t.start, stimme); geh(heim()) }
  const starten = was => {
    setAnsicht(was)
    if (was === 'tour') zeig(0)
    if (was === 'profil') { setDaumen(true); sprich(t.profilText, stimme) }
    if (was === 'stil') sprich(t.stilFrage, stimme)
    if (was === 'roentgen') sprich(t.roentgenHilfe, stimme)
  }

  const umbauen = async neu => {
    if (blitz) return
    setDaumen(false)
    await geh(20)
    setBlitz(true)
    const fertig = geh(heim())
    await warte(ruhig() ? 0 : 450)
    stilSetzen(neu)
    setStil(neu)
    await fertig
    setBlitz(false); setDaumen(true); sprich(t.stilFertig, stimme)
  }
  useEffect(() => () => stilSetzen('original'), [])

  useEffect(() => {
    if (ansicht === 'zu' || ansicht === 'roentgen') return
    const taste = e => { if (e.key === 'Escape') schliessen() }
    document.addEventListener('keydown', taste)
    return () => document.removeEventListener('keydown', taste)
  }, [ansicht, schliessen])

  const kopieren = async () => {
    try { await navigator.clipboard.writeText(t.profil); setKopiert(true); setTimeout(() => setKopiert(false), 2000) } catch { /* Text bleibt markierbar */ }
  }

  const src = richtung ? `${richtung}_${LAUF[bild % LAUF.length]}` : daumen ? 'daumen' : 'idle'
  const punkt = (was, nr) => (
    <button key={was} type="button" className="ava-punkt" onClick={() => starten(was)}>
      <span className="ava-nr">{nr}</span><span><b>{t.menue[was][0]}</b><small>{t.menue[was][1]}</small></span>
    </button>
  )

  return (
    <>
      <div className="stil-schicht" aria-hidden="true" />
      {blitz && <div className="ava-wisch" aria-hidden="true" />}
      {ansicht === 'tour' && licht && <div className="ava-licht" style={licht} aria-hidden="true" />}
      {ansicht === 'roentgen' && <Suspense fallback={null}><Roentgen t={t} sprache={language} ende={schliessen} beimOeffnen={() => setSatz('')} /></Suspense>}

      <div className="ava">
        {satz && (
          <div className={`ava-blase ${ansicht}`} style={{ '--x': `${x + BREITE / 2}px`, '--ms': `${dauer}ms` }}>
            {ansicht !== 'zu' && (
              <div className="ava-kopf">
                {ansicht !== 'menue' && <button type="button" onClick={menue}>‹ {t.zurueck}</button>}
                <button type="button" aria-pressed={stimme} onClick={() => { if (stimme) window.speechSynthesis?.cancel(); else sprich(satz, true); setStimme(!stimme) }}>{stimme ? t.stimmeAus : t.stimmeAn}</button>
                <button type="button" className="ava-zu" onClick={schliessen} aria-label={t.schliessen}>✕</button>
              </div>
            )}
            <p className="ava-satz"><span className="ava-sr" aria-live="polite">{satz}</span><span aria-hidden="true">{satz.slice(0, getippt)}<span style={{ opacity: 0 }}>{satz.slice(getippt)}</span></span></p>
            {ansicht === 'menue' && (
              <div className="ava-menue">
                <h4>{t.fuerRecruiter}</h4>{punkt('tour', 1)}{punkt('profil', 2)}
                <h4>{t.fuerDevs}</h4>{punkt('roentgen', 3)}{punkt('stil', 4)}
              </div>
            )}
            {ansicht === 'tour' && (
              <div className="ava-fuss">
                <span>{schritt + 1} / {t.tour.length}</span>
                {schritt > 0 && <button type="button" onClick={() => zeig(schritt - 1)}>{t.zurueck}</button>}
                <button type="button" className="ava-haupt" onClick={() => schritt < t.tour.length - 1 ? zeig(schritt + 1) : schliessen()}>{schritt < t.tour.length - 1 ? t.weiter : t.ende}</button>
              </div>
            )}
            {ansicht === 'profil' && (
              <>
                <pre className="ava-profil">{t.profil}</pre>
                <div className="ava-fuss">
                  <a href="/Eeraj_Jan_CV.pdf" target="_blank" rel="noreferrer">{t.cv}</a>
                  <button type="button" className="ava-haupt" onClick={kopieren}>{kopiert ? t.kopiert : t.kopieren}</button>
                </div>
              </>
            )}
            {ansicht === 'stil' && (
              <div className="ava-stile">
                {Object.entries(t.stile).map(([k, name]) => <button key={k} type="button" aria-pressed={stil === k} onClick={() => umbauen(k)}>{name}</button>)}
              </div>
            )}
          </div>
        )}
        <button type="button" className="ava-figur" aria-label={t.oeffnen} aria-expanded={ansicht !== 'zu'}
          style={{ transform: `translateX(${x}px)`, transitionDuration: `${dauer}ms` }}
          onClick={() => ansicht === 'zu' ? menue() : schliessen()}>
          <img src={`/avatar/${src}.webp`} alt="" className={richtung ? '' : 'ava-atmet'} draggable="false" />
        </button>
      </div>
    </>
  )
}
