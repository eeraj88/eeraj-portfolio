import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import { useLanguage } from '../../Context/LanguageContext'
import { texte } from './texte'
import { thema, themen, finde } from './wissen'
import { spieleBeat } from './beat'
import { pruefe } from './farben'
import './avatar.css'

const Roentgen = lazy(() => import('./Roentgen'))

const BREITE = 54
const START = ['warum', 'motorsport', 'projekte', 'beat']
const POSEN = ['blinzel', 'schau_l', 'schau_r', 'links', 'rechts', 'rede', 'daumen']
const warte = ms => new Promise(r => setTimeout(r, ms))
const ruhig = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const heim = () => document.documentElement.clientWidth - BREITE - 24

const stilSetzen = (name, farben) => {
  const wurzel = document.documentElement
  if (name === 'original') delete wurzel.dataset.stil
  else wurzel.dataset.stil = name
  if (farben) Object.entries(farben).forEach(([k, v]) => wurzel.style.setProperty(`--e-${k}`, v))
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
  const [ansicht, setAnsicht] = useState('zu') // zu, chat, tour, roentgen
  const [satz, setSatz] = useState('')
  const [getippt, setGetippt] = useState(0)
  const [x, setX] = useState(heim)
  const [beamt, setBeamt] = useState(false)
  const [pose, setPose] = useState('idle')
  const [frage, setFrage] = useState('')
  const [eingabe, setEingabe] = useState('')
  const [vorschlaege, setVorschlaege] = useState(START)
  const [karte, setKarte] = useState(null) // profil, stil, cv
  const [denkt, setDenkt] = useState(false)
  const [vonKi, setVonKi] = useState(false)
  const [tanzt, setTanzt] = useState(false)
  const [schritt, setSchritt] = useState(0)
  const [ziel, setZiel] = useState(null)
  const [licht, setLicht] = useState(null)
  const [stimme, setStimme] = useState(false)
  const [kopiert, setKopiert] = useState(false)
  const [stil, setStil] = useState('original')
  const [blitz, setBlitz] = useState(false)
  const nr = useRef(0) // laufende Frage, ältere Antworten werden verworfen
  const kiAus = useRef(false)
  const verlauf = useRef([])
  const beat = useRef(null)
  const spricht = getippt < satz.length && ansicht !== 'zu'

  // Bilder vorladen, damit beim Blinzeln nichts flackert
  useEffect(() => { POSEN.forEach(n => { new Image().src = `/avatar/${n}.webp` }) }, [])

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
    const id = setTimeout(() => setGetippt(g => g + 3), 22)
    return () => clearTimeout(id)
  }, [getippt, satz])

  // Steht ruhig da, blinzelt und schaut sich ab und zu um
  useEffect(() => {
    if (ruhig()) return
    let id
    const kurz = (p, ms) => { setPose(p); id = setTimeout(() => { setPose('idle'); naechste() }, ms) }
    const naechste = () => {
      id = setTimeout(() => {
        const w = Math.random()
        if (w < 0.6) kurz('blinzel', 140)
        else if (w < 0.8) kurz(Math.random() < 0.6 ? 'schau_l' : 'schau_r', 1100)
        else kurz(Math.random() < 0.7 ? 'links' : 'rechts', 1900)
      }, 1800 + Math.random() * 2600)
    }
    naechste()
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    const neu = () => setX(heim())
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

  // Scheinwerfer folgt dem Ziel beim Scrollen. Im Chat geht er nach ein paar Sekunden wieder aus
  useEffect(() => {
    if (!ziel) return
    let id
    const folgen = () => {
      const r = document.querySelector(ziel)?.getBoundingClientRect()
      if (r) setLicht({ top: r.top - 10, left: r.left - 10, width: r.width + 20, height: r.height + 20 })
      id = requestAnimationFrame(folgen)
    }
    folgen()
    const aus = ansicht === 'chat' && setTimeout(() => setZiel(null), 7000)
    return () => { cancelAnimationFrame(id); clearTimeout(aus); setLicht(null) }
  }, [ziel, ansicht])

  const beame = async nach => {
    const neu = Math.max(12, Math.min(nach, heim()))
    if (Math.abs(neu - x) < 6) return
    if (!ruhig()) { setBeamt(true); await warte(170) }
    setX(neu); setBeamt(false)
  }

  const zeige = wahl => {
    const r = document.querySelector(wahl)?.getBoundingClientRect()
    if (!r) return
    setZiel(wahl)
    window.scrollTo({ top: r.top + window.scrollY - 90, behavior: ruhig() ? 'instant' : 'smooth' })
    beame(platzNeben(r))
  }

  const stoppBeat = () => { beat.current?.(); beat.current = null }

  const umbauen = async (neu, farben) => {
    if (blitz) return
    setBlitz(true)
    await warte(ruhig() ? 0 : 450)
    stilSetzen(neu, farben); setStil(neu)
    await warte(ruhig() ? 0 : 550)
    setBlitz(false)
  }
  useEffect(() => () => { stilSetzen('original'); beat.current?.() }, [])

  const mach = ([was, wert]) => {
    if (was === 'projekt') zeige(`[data-projekt="${wert}"]`)
    if (was === 'kontakt') zeige('[data-quelle="Contact.jsx"]')
    if (was === 'roentgen') setAnsicht('roentgen')
    if (was === 'farben') umbauen('eigen', wert)
    if (was === 'beat') { stoppBeat(); setTanzt(true); beat.current = spieleBeat(() => setTanzt(false)) }
    if (['profil', 'stil', 'cv'].includes(was)) setKarte(was)
  }

  const vorher = text => {
    nr.current++
    setAnsicht('chat'); setFrage(text); setEingabe(''); setKarte(null); setVonKi(false); setDenkt(false); setZiel(null)
    return nr.current
  }
  const antworte = (txt, weiter, tu) => {
    setDenkt(false); setVorschlaege(weiter); sprich(txt, stimme)
    if (tu) mach(tu)
    if (!['projekt', 'kontakt'].includes(tu?.[0])) beame(heim())
  }
  const zumThema = id => { const x = thema(id); vorher(x.frage[language]); antworte(x.antwort[language], x.weiter, x.tu) }

  const fragen = async text => {
    const gefragt = text.trim()
    if (!gefragt) return
    const direkt = themen.find(x => x.frage[language].toLowerCase() === gefragt.toLowerCase())
    if (direkt) return zumThema(direkt.id)
    const meine = vorher(gefragt)
    if (!kiAus.current) {
      setDenkt(true); setSatz(t.denkt); setGetippt(999)
      try {
        const r = await fetch('/api/avatar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ frage: gefragt, verlauf: verlauf.current }), signal: AbortSignal.timeout(25000) })
        if (meine !== nr.current) return
        if (r.status === 429) return antworte(t.zuoft, ['kontakt', 'warum'])
        if (r.status === 503 || r.status === 404) kiAus.current = true
        if (r.ok) {
          const d = await r.json()
          if (meine !== nr.current) return
          verlauf.current = [...verlauf.current, { frage: gefragt, antwort: d.antwort }].slice(-3)
          const farben = d.aktion === 'farben' && pruefe(d.farben)
          const tu = d.aktion === 'keine' || (d.aktion === 'projekt' && !d.wert) ? null
            : d.aktion === 'farben' ? (farben ? ['farben', farben] : ['stil', '']) : [d.aktion, d.wert]
          setVonKi(true)
          return antworte(d.antwort, finde(gefragt, language)?.weiter || START, tu)
        }
      } catch { /* weiter ohne KI */ }
      if (meine !== nr.current) return
    }
    const x = finde(gefragt, language)
    if (x) antworte(x.antwort[language], x.weiter, x.tu)
    else antworte(t.unbekannt, ['kontakt', 'warum', 'technik'])
  }

  const tour = async i => {
    nr.current++
    const [wahl, txt] = t.tour[i]
    setAnsicht('tour'); setSchritt(i); setFrage(''); setKarte(null)
    sprich(txt, stimme); zeige(wahl)
  }

  const chat = () => { vorher(''); antworte(t.start, START) }
  const schliessen = () => {
    nr.current++
    window.speechSynthesis?.cancel(); beat.current?.(); beat.current = null
    setAnsicht('zu'); setSatz(''); setZiel(null); setDenkt(false); setX(heim())
  }
  const beimOeffnen = useCallback(() => setSatz(''), [])

  useEffect(() => {
    if (ansicht === 'zu' || ansicht === 'roentgen') return
    const taste = e => { if (e.key === 'Escape') schliessen() }
    document.addEventListener('keydown', taste)
    return () => document.removeEventListener('keydown', taste)
  }, [ansicht, schliessen])

  const kopieren = async () => {
    try { await navigator.clipboard.writeText(t.profil); setKopiert(true); setTimeout(() => setKopiert(false), 2000) } catch { /* Text bleibt markierbar */ }
  }

  const daumen = karte === 'profil' || (ansicht === 'tour' && schritt === t.tour.length - 1)
  const bild = denkt ? 'schau_l' : blitz ? 'links' : spricht && Math.floor(getippt / 9) % 2 ? 'rede' : pose !== 'idle' ? pose : daumen ? 'daumen' : 'idle'
  const amStart = ansicht === 'chat' && !frage

  return (
    <>
      <div className="stil-schicht" aria-hidden="true" />
      {blitz && <div className="ava-wisch" aria-hidden="true" />}
      {licht && <div className="ava-licht" style={licht} aria-hidden="true" />}
      {ansicht === 'roentgen' && <Suspense fallback={null}><Roentgen t={t} sprache={language} ende={schliessen} beimOeffnen={beimOeffnen} /></Suspense>}

      <div className="ava">
        {satz && (
          <div className={`ava-blase ${ansicht}`} style={{ '--x': `${x + BREITE / 2}px` }}>
            {ansicht !== 'zu' && (
              <div className="ava-kopf">
                {!amStart && <button type="button" onClick={chat}>‹ {t.zurueck}</button>}
                <button type="button" aria-pressed={stimme} onClick={() => { if (stimme) window.speechSynthesis?.cancel(); else sprich(satz, true); setStimme(!stimme) }}>{stimme ? t.stimmeAus : t.stimmeAn}</button>
                <button type="button" className="ava-zu" onClick={schliessen} aria-label={t.schliessen}>✕</button>
              </div>
            )}
            {ansicht === 'chat' && frage && <p className="ava-frage">{frage}</p>}
            <p className="ava-satz"><span className="ava-sr" aria-live="polite">{satz}</span><span aria-hidden="true">{satz.slice(0, getippt)}<span style={{ opacity: 0 }}>{satz.slice(getippt)}</span></span></p>
            {ansicht === 'chat' && (
              <>
                {vonKi && <small className="ava-hinweis">{t.hinweis}</small>}
                {karte === 'profil' && (
                  <>
                    <pre className="ava-profil">{t.profil}</pre>
                    <div className="ava-fuss"><button type="button" className="ava-haupt" onClick={kopieren}>{kopiert ? t.kopiert : t.kopieren}</button></div>
                  </>
                )}
                {karte === 'cv' && <div className="ava-fuss"><a className="ava-haupt" href="/Eeraj_Jan_CV.pdf" target="_blank" rel="noreferrer">{t.cv}</a></div>}
                {karte === 'stil' && (
                  <div className="ava-stile">
                    {Object.entries(t.stile).map(([k, name]) => <button key={k} type="button" aria-pressed={stil === k} onClick={() => umbauen(k)}>{name}</button>)}
                  </div>
                )}
                {stil === 'eigen' && karte !== 'stil' && <div className="ava-stile"><button type="button" onClick={() => umbauen('original')}>{t.stile.original}</button></div>}
                {tanzt && <div className="ava-stile"><button type="button" onClick={stoppBeat}>{t.stopp}</button></div>}
                {!denkt && <div className="ava-chips">{vorschlaege.map(id => <button key={id} type="button" onClick={() => zumThema(id)}>{thema(id).frage[language]}</button>)}</div>}
                <form className="ava-eingabe" onSubmit={e => { e.preventDefault(); fragen(eingabe) }}>
                  <input value={eingabe} onChange={e => setEingabe(e.target.value)} placeholder={t.platzhalter} aria-label={t.platzhalter} maxLength={500} enterKeyHint="send" autoComplete="off" />
                  <button type="submit" aria-label={t.senden}>➜</button>
                </form>
                {amStart && (
                  <div className="ava-knoepfe">
                    <button type="button" onClick={() => tour(0)}>{t.knoepfe.tour}</button>
                    {['profil', 'code', 'stil'].map(id => <button key={id} type="button" onClick={() => zumThema(id)}>{t.knoepfe[id]}</button>)}
                  </div>
                )}
              </>
            )}
            {ansicht === 'tour' && (
              <div className="ava-fuss">
                <span>{schritt + 1} / {t.tour.length}</span>
                {schritt > 0 && <button type="button" onClick={() => tour(schritt - 1)}>{t.zurueck}</button>}
                <button type="button" className="ava-haupt" onClick={() => schritt < t.tour.length - 1 ? tour(schritt + 1) : schliessen()}>{schritt < t.tour.length - 1 ? t.weiter : t.ende}</button>
              </div>
            )}
          </div>
        )}
        <button type="button" className={`ava-figur${beamt ? ' beamt' : ''}`} aria-label={t.oeffnen} aria-expanded={ansicht !== 'zu'} style={{ left: x }}
          onClick={() => ansicht === 'zu' ? chat() : schliessen()}>
          <img src={`/avatar/${bild}.webp`} alt="" className={tanzt ? 'ava-tanzt' : 'ava-atmet'} draggable="false" />
        </button>
      </div>
    </>
  )
}
