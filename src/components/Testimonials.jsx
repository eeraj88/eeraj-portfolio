import { useEffect, useRef, useState } from 'react'
import KommentarFormular from './KommentarFormular'
import { ladeKommentare } from '../lib/kommentare'
import { useLanguage } from '../Context/LanguageContext'
import translationsDe from '../translations/de'
import translationsEn from '../translations/en'

const translations = {
  de: translationsDe,
  en: translationsEn
}

const C = { cyan: 'var(--cyan)', cyanGlow: 'var(--cyan-glow)', cyanBorder: 'var(--cyan-border)', cyanBorderStrong: 'var(--cyan-border-strong)', bg2: 'var(--bg-2)', text0: 'var(--text-0)', text1: 'var(--text-1)', text2: 'var(--text-2)', text3: 'var(--text-3)' }
const fontDisplay = "'Space Grotesk', system-ui, sans-serif"
const fontMono = "'JetBrains Mono', ui-monospace, monospace"
const ease = 'cubic-bezier(0.22, 0.61, 0.36, 1)'

function Person({ t }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: `1px solid var(--cyan-border)`, paddingTop: '16px' }}>
      <div aria-hidden="true" style={{
        width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0,
        display: 'grid', placeItems: 'center',
        background: 'var(--cyan-bg-soft)', border: `2px solid ${C.cyanBorder}`,
        fontFamily: fontDisplay, fontWeight: 600, color: C.cyan,
      }}>{t.name.trim().charAt(0).toUpperCase()}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: fontDisplay, fontSize: '15px', fontWeight: 600, color: C.text0 }}>{t.name}</div>
        {t.woher && <div style={{ fontFamily: fontMono, fontSize: '11px', color: C.cyan, letterSpacing: '0.04em' }}>{t.woher}</div>}
      </div>
    </div>
  )
}

// Zeigt einen langen Kommentar komplett. Esc und Klick daneben schließen das Fenster.
function GanzerKommentar({ t, closeLabel, onClose }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return (
    <dialog ref={ref} className="ganz" aria-label={t.name} onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div>
        <button type="button" className="ganz-zu" onClick={() => ref.current.close()} aria-label={closeLabel}>✕</button>
        <p>{t.text}</p>
        <Person t={t} />
      </div>
    </dialog>
  )
}

function TestiCard({ t, moreLabel, onMehr, kopie }) {
  // „Mehr lesen“ gibt es nur, wenn der Text wirklich abgeschnitten ist
  const textRef = useRef(null)
  const [gekuerzt, setGekuerzt] = useState(false)
  useEffect(() => {
    const el = textRef.current
    const pruefe = () => setGekuerzt(el.scrollHeight > el.clientHeight + 1)
    const beobachter = new ResizeObserver(pruefe)
    beobachter.observe(el)
    return () => beobachter.disconnect()
  }, [t.text])

  return (
    <div style={{
      flex: '0 0 min(380px, 82vw)',
      minHeight: '260px',
      display: 'flex', flexDirection: 'column',
      background: C.bg2,
      border: `1px solid ${C.cyanBorder}`,
      borderRadius: '24px',
      padding: '26px 26px 22px',
      position: 'relative',
      boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
      transition: `transform 0.3s ${ease}, border-color 0.3s ${ease}, box-shadow 0.3s ${ease}`,
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = C.cyanBorderStrong
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = `0 4px 24px rgba(0,0,0,0.5), 0 0 32px rgba(34,211,238,0.18)`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = C.cyanBorder
        e.currentTarget.style.transform = 'none'
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.5)'
      }}
    >
      {/* Quote mark */}
      <div style={{
        position: 'absolute', top: '8px', right: '22px',
        fontFamily: fontDisplay, fontSize: '72px', lineHeight: 1,
        color: C.cyanBorder, pointerEvents: 'none',
      }}>"</div>

      {/* Stars */}
      <div style={{ display: 'flex', gap: '4px', height: '14px', marginBottom: '16px' }}>
        {[...Array(t.sterne || 0)].map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill={C.cyan}>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote ref={textRef} style={{
        fontFamily: "'Inter', system-ui, sans-serif",
        fontSize: '14px', lineHeight: 1.7,
        color: C.text1,
        margin: gekuerzt ? '0 0 4px' : '0 0 20px',
        display: '-webkit-box',
        WebkitLineClamp: 7,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        overflowWrap: 'anywhere',
      }}>
        "{t.text}"
      </blockquote>

      {gekuerzt && (
        <button type="button" className="mehr" tabIndex={kopie ? -1 : undefined} onClick={() => onMehr(t)}>{moreLabel}</button>
      )}

      <div style={{ marginTop: 'auto' }}><Person t={t} /></div>
    </div>
  )
}

function Testimonials() {
  const { language } = useLanguage()
  const t = translations[language]

  const [stimmen, setStimmen] = useState([])
  const [ganz, setGanz] = useState(null)
  const karte = { moreLabel: t.testimonials.more, onMehr: setGanz }
  useEffect(() => ladeKommentare(setStimmen), [])

  // Ab drei Stimmen läuft das Band. Wenige Stimmen werden wiederholt, bis eine Hälfte breit genug ist.
  const laeuft = stimmen.length >= 3
  const haelfte = laeuft ? Array.from({ length: Math.ceil(8 / stimmen.length) }, () => stimmen).flat() : stimmen

  return (
    <section id="testimonials" style={{
      padding: '96px 0',
      background: 'var(--flaeche)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 3 }}>
        {/* Section head */}
        <div style={{ marginBottom: '56px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: fontMono, fontSize: '12px', letterSpacing: '0.18em',
            textTransform: 'uppercase', color: C.cyan,
          }}>
            <span style={{ width: '24px', height: '1px', background: C.cyan, boxShadow: `0 0 6px ${C.cyanGlow}`, display: 'inline-block' }} />
            04 — {t.testimonials.title}
          </span>
          <h2 style={{
            fontFamily: fontDisplay,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.05,
            margin: '16px 0 12px',
            color: 'var(--text-0)',
          }}>
            {t.testimonials.headingPre}<em style={{ fontStyle: 'normal', color: 'var(--cyan)', textShadow: '0 0 24px var(--cyan-glow)' }}>{t.testimonials.headingEm}</em>
          </h2>
          <p style={{ color: 'var(--text-2)', fontSize: '16px' }}>
            {t.testimonials.subtitle}
          </p>
        </div>
      </div>

      {stimmen.length > 0 && (
        <div className={laeuft ? 'stimmen-buehne laeuft' : 'stimmen-buehne'}>
          <div className={laeuft ? 'stimmen-band' : 'stimmen-ruhig'} style={laeuft ? { animationDuration: `${haelfte.length * 8}s` } : undefined}>
            {haelfte.map((s, i) => <TestiCard key={`a${i}`} t={s} {...karte} />)}
            {laeuft && haelfte.map((s, i) => <div key={`b${i}`} aria-hidden="true" style={{ display: 'flex' }}><TestiCard t={s} {...karte} kopie /></div>)}
          </div>
        </div>
      )}

      {ganz && <GanzerKommentar t={ganz} closeLabel={t.testimonials.close} onClose={() => setGanz(null)} />}

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 3 }}>
        <KommentarFormular t={t.testimonials.form} onDemo={s => setStimmen(alt => [s, ...alt])} />
      </div>

      <style>{`
        .stimmen-buehne { overflow: hidden; margin-bottom: 40px; }
        .stimmen-buehne.laeuft {
          -webkit-mask-image: linear-gradient(90deg, transparent, black 6%, black 94%, transparent);
          mask-image: linear-gradient(90deg, transparent, black 6%, black 94%, transparent); }
        .stimmen-band, .stimmen-ruhig { display: flex; padding: 12px 0; }
        .stimmen-band { width: max-content; animation: stimmenLauf linear infinite; }
        .stimmen-band > * { margin-right: 22px; }
        .stimmen-ruhig { gap: 22px; flex-wrap: wrap; max-width: 1400px; margin: 0 auto; padding: 12px 24px; }
        .stimmen-buehne:hover .stimmen-band { animation-play-state: paused; }
        .mehr { align-self: flex-start; min-height: 44px; margin: 0 0 6px -10px; padding: 0 10px; background: none; border: 0; border-radius: 8px; color: var(--cyan); font: 600 13px 'JetBrains Mono', monospace; cursor: pointer; }
        .mehr:hover { text-decoration: underline; }
        .mehr:focus-visible, .ganz-zu:focus-visible { outline: 2px solid var(--cyan); }
        .ganz { width: min(620px, calc(100vw - 32px)); max-height: 85vh; margin: auto; padding: 0; overflow-y: auto; background: var(--bg-1); border: 1px solid var(--cyan-border-strong); border-radius: 20px; }
        .ganz::backdrop { background: rgba(0,0,0,.8); }
        .ganz > div { position: relative; padding: 60px 28px 28px; }
        .ganz p { margin: 0 0 24px; font: 16px/1.75 'Inter', system-ui, sans-serif; color: var(--text-1); white-space: pre-line; overflow-wrap: anywhere; }
        .ganz-zu { position: absolute; top: 10px; right: 10px; width: 44px; height: 44px; background: none; border: 0; border-radius: 10px; color: var(--text-1); font-size: 18px; cursor: pointer; }
        .stimmen-buehne:focus-within .stimmen-band { animation-play-state: paused; }
        @keyframes stimmenLauf { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .stimmen-band { animation: none; } .stimmen-buehne { overflow-x: auto; }
        }
      `}</style>
    </section>
  )
}

export default Testimonials
