import { useState, useEffect } from 'react'
import projects from '../data/projects'
import { useLanguage } from '../Context/LanguageContext'
import translationsDe from '../translations/de'
import translationsEn from '../translations/en'
import LikeButton from './LikeButton'
import Comments from './Comments'
import { masse, zuKarte, flach, ruhig } from '../lib/stapel'
import './projekte.css'

const translations = {
  de: translationsDe,
  en: translationsEn
}

const C = { cyan: 'var(--cyan)', cyanGlow: 'var(--cyan-glow)', cyanBorder: 'var(--cyan-border)', cyanBorderStrong: 'var(--cyan-border-strong)', cyanBg: 'var(--cyan-bg-soft)', bg2: 'var(--bg-2)', bg3: 'var(--bg-3)', text0: 'var(--text-0)', text1: 'var(--text-1)', text2: 'var(--text-2)', text3: 'var(--text-3)' }
const fontDisplay = "'Space Grotesk', system-ui, sans-serif"
const fontMono = "'JetBrains Mono', ui-monospace, monospace"
const ease = 'cubic-bezier(0.22, 0.61, 0.36, 1)'

const titelVon = (p, lang) => (lang === 'en' && p.titelEn) || p.titel
const textVon = (p, lang) => (lang === 'en' && p.beschreibungEn) || p.beschreibung

// "Hidden Word – Multiplayer-Wortspiel mit KI" wird zu großem Namen und kleiner Zeile darunter
const unterzeile = (p, lang) => titelVon(p, lang).split(' – ')[1] || (p.id === 8 ? (lang === 'en' ? 'Lead search for construction sales' : 'Leadsuche für den Bauvertrieb') : (lang === 'en' ? 'AI app for field sales' : 'KI-App für den Außendienst'))

function Karte({ projekt: p, nr, onClick, t, language }) {
  return (
    <div className="platz" onFocus={e => { if (e.target.matches(':focus-visible')) zuKarte(nr) }}>
      <article className="karte" data-projekt={p.id} style={{ '--ton': p.ton, '--grund': p.grund, '--fokus': p.fokus }}>
        <div className="karte-text">
          <h3>{p.kurz}</h3>
          <small>{unterzeile(p, language)}</small>
          <p>{textVon(p, language)}</p>
          <div className="karte-technik">{p.technologien.slice(0, 4).join(' · ')}</div>
          <div className="karte-knoepfe">
            {p.link && <a className="haupt" href={p.link} target="_blank" rel="noreferrer">{t.projects.live}</a>}
            <button type="button" onClick={() => onClick(p)}>{t.projects.details}</button>
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
            <LikeButton projectId={p.id} compact />
          </div>
        </div>
        <div className="karte-bild"><img src={p.bild} alt="" loading="lazy" /></div>
      </article>
    </div>
  )
}

function Projects() {
  const { language } = useLanguage()
  const t = translations[language]
  const [aktivesProjekt, setAktivesProjekt] = useState(null)
  const [oben, setOben] = useState(-1) // Karte, die gerade vorne liegt

  // Karten je nach Scrollstand kippen, verkleinern und abdunkeln
  useEffect(() => {
    let id = 0, m = null
    const malen = () => {
      id = 0
      if (!m) m = masse()
      if (!m) return
      const s = (window.scrollY - m.start) / m.schritt, letzte = m.plaetze.length - 1
      setOben(s < -0.6 ? -1 : Math.min(letzte, Math.max(0, Math.round(s))))
      if (flach()) return
      const schmal = window.innerWidth < 900
      m.plaetze.forEach((platz, i) => {
        const karte = platz.firstElementChild
        const d = Math.max(-1, Math.min(s, letzte) - i) // unter 0: kommt noch, über 0: wird verdeckt
        const zu = Math.max(0, Math.min(d, 1)), tief = Math.max(0, Math.min(d, 3)), an = Math.max(0, -d)
        const kippen = Math.sin(zu * Math.PI) * 9 - an * 16
        karte.style.transform = `translate3d(0, ${-tief * (schmal ? 7 : 11)}px, ${-Math.sin(zu * Math.PI) * 90}px) rotateX(${kippen}deg) scale(${1 - tief * 0.045 - an * 0.06})`
        karte.style.visibility = d > 3.2 ? 'hidden' : ''
        karte.style.setProperty('--schatten', (zu * 0.62).toFixed(3))
        karte.style.setProperty('--schub', `${(an * 3.5 - zu * 3).toFixed(2)}%`)
        karte.style.setProperty('--zoom', (1 + an * 0.22).toFixed(3))
      })
    }
    const los = () => { if (!id) id = requestAnimationFrame(malen) }
    const neu = () => { m = null; los() }
    const beobachter = new ResizeObserver(neu)
    beobachter.observe(document.body)
    window.addEventListener('scroll', los, { passive: true })
    window.addEventListener('resize', neu)
    los()
    return () => { cancelAnimationFrame(id); beobachter.disconnect(); window.removeEventListener('scroll', los); window.removeEventListener('resize', neu) }
  }, [])

  useEffect(() => {
    if (!aktivesProjekt) return
    const taste = e => { if (e.key === 'Escape') setAktivesProjekt(null) }
    document.addEventListener('keydown', taste)
    return () => document.removeEventListener('keydown', taste)
  }, [aktivesProjekt])

  const ueberspringen = () => document.getElementById('testimonials')?.scrollIntoView({ behavior: ruhig() ? 'instant' : 'smooth' })

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className="pk-kopf" data-formen="auto,code" data-seite="rechts">
        <div className="pk-fest">
          <h2 className="pk-titel">{t.projects.headingPre}<em>{t.projects.title}</em></h2>
          <div className="pk-worte">{t.projects.worte.map((w, i) => <p key={i} data-wort={i}>{w}</p>)}</div>
        </div>
      </div>

      <div>
        <nav className="pk-leiste" aria-label={t.projects.title} style={{ '--ton': projects[oben]?.ton }}>
          {projects.map((p, i) => (
            <button key={p.id} type="button" aria-current={oben === i} aria-label={p.kurz} onClick={() => zuKarte(i)}><b>{p.kurz}</b><i>{i + 1}</i></button>
          ))}
          <button type="button" className="pk-weiter" onClick={ueberspringen}>{t.projects.skip}</button>
        </nav>
        <div className="pk-stapel" data-stapel>
          {projects.map((p, i) => <Karte key={p.id} projekt={p} nr={i} onClick={setAktivesProjekt} t={t} language={language} />)}
        </div>
      </div>

      {/* Modal */}
      {aktivesProjekt && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.85)', padding: '16px', backdropFilter: 'blur(8px)' }}
          onClick={() => setAktivesProjekt(null)}
        >
          <div
            style={{ width: '100%', maxWidth: '680px', borderRadius: '20px', padding: '32px', position: 'relative', maxHeight: '90vh', overflowY: 'auto', background: 'var(--bg-1)', border: `1px solid var(--cyan-border)`, boxShadow: `0 0 60px var(--cyan-glow)` }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setAktivesProjekt(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.bg2, border: `1px solid ${C.cyanBorder}`, color: C.text2, cursor: 'pointer', fontSize: '16px', zIndex: 10 }}
            >✕</button>

            {aktivesProjekt.bild && (
              <div style={{ aspectRatio: '16/10', margin: '-32px -32px 24px', borderRadius: '20px 20px 0 0', overflow: 'hidden' }}>
                <img src={aktivesProjekt.bild} alt={titelVon(aktivesProjekt, language)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}

            <h3 style={{ fontFamily: fontDisplay, fontSize: '24px', fontWeight: 700, color: C.text0, margin: '0 0 16px' }}>{titelVon(aktivesProjekt, language)}</h3>
            <p style={{ color: C.text2, marginBottom: '24px', lineHeight: 1.7 }}>{textVon(aktivesProjekt, language)}</p>
            {aktivesProjekt.status === 'wip' && (
              <p style={{ fontFamily: fontMono, fontSize: '12px', color: '#fbbf24', marginBottom: '24px' }}>{t.projects.wip}</p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {aktivesProjekt.technologien.map(tech => (
                <span key={tech} style={{ fontFamily: fontMono, fontSize: '12px', padding: '5px 12px', borderRadius: '9999px', background: C.cyanBg, border: `1px solid ${C.cyanBorder}`, color: C.cyan }}>{tech}</span>
              ))}
            </div>

            <p style={{ fontFamily: fontMono, fontSize: '12px', color: C.text3, marginBottom: '24px' }}>
              {t.projects.categoryLabel}: {Array.isArray(aktivesProjekt.kategorie) ? aktivesProjekt.kategorie.join(', ') : aktivesProjekt.kategorie}
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {aktivesProjekt.link && aktivesProjekt.link !== '#' && (
                <a href={aktivesProjekt.link} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', background: 'var(--cyan)', color: 'var(--bg-0)', fontFamily: fontMono, fontSize: '13px', fontWeight: 600, textDecoration: 'none', transition: `all 0.3s ${ease}` }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#00fff5'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = C.cyan; e.currentTarget.style.transform = 'none' }}
                >Live Demo</a>
              )}
              {aktivesProjekt.github && (
                <a href={aktivesProjekt.github} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', background: 'transparent', color: C.cyan, fontFamily: fontMono, fontSize: '13px', border: `1px solid ${C.cyanBorderStrong}`, textDecoration: 'none' }}>GitHub</a>
              )}
            </div>

            <div><LikeButton projectId={aktivesProjekt.id} /></div>
            <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: `1px solid var(--cyan-border)` }}>
              <Comments projectId={aktivesProjekt.id} />
            </div>
          </div>
        </div>
      )}

    </section>
  )
}

export default Projects
