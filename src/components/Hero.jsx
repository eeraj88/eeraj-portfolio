import { useContext, useEffect, useState, useRef } from 'react'
import { ThemeContext } from '../Context/ThemeContext'
import { useLanguage } from '../Context/LanguageContext'
import translationsDe from '../translations/de'
import translationsEn from '../translations/en'

const translations = {
  de: translationsDe,
  en: translationsEn
}

function Hero() {
  const { istDunkel } = useContext(ThemeContext)
  const { language } = useLanguage()
  const t = translations[language]

  const zeilen = [t.hero.hallo, t.hero.name]
  const laenge = zeilen[0].length + zeilen[1].length
  const [getippt, setGetippt] = useState(0) // Buchstaben der Begrüßung, die schon stehen
  const [rolle, setRolle] = useState(0)
  const [rollenLaenge, setRollenLaenge] = useState(0)
  const fertig = getippt >= laenge
  const [showResumeModal, setShowResumeModal] = useState(false)
  const photoBgRef = useRef(null)

  // Begrüßung tippen: leicht ungleichmäßig wie von Hand, kurze Pause nach dem Komma und vor dem Namen
  useEffect(() => {
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (ruhig) { setGetippt(laenge); photoBgRef.current?.classList.add('photo-in'); return }
    let id, n = 0
    setGetippt(0); setRollenLaenge(0); setRolle(0)
    const text = zeilen.join('')
    const tippe = () => {
      n++
      setGetippt(n)
      if (n === zeilen[0].length) photoBgRef.current?.classList.add('photo-in')
      if (n >= text.length) { id = setTimeout(() => photoBgRef.current?.classList.add('photo-glitch'), 900); return }
      const pause = text[n - 1] === ',' ? 320 : n === zeilen[0].length ? 420 : 55 + Math.random() * 55
      id = setTimeout(tippe, pause)
    }
    id = setTimeout(tippe, 700)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  // Danach die Rollen: tippen, stehen lassen, löschen, nächste
  useEffect(() => {
    if (!fertig) return
    const rollen = t.hero.roles
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setRollenLaenge(rollen[0].length); return }
    let id, nr = 0, n = 0, weg = false
    const schritt = () => {
      const voll = rollen[nr].length
      n += weg ? -1 : 1
      setRollenLaenge(n)
      let pause = weg ? 28 : 50 + Math.random() * 35
      if (!weg && n >= voll) { weg = true; pause = 2400 }
      else if (weg && n <= 0) { weg = false; nr = (nr + 1) % rollen.length; setRolle(nr); pause = 350 }
      id = setTimeout(schritt, pause)
    }
    id = setTimeout(schritt, 600)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fertig, language])

  // Der ganze Text steht von Anfang an unsichtbar da, deshalb springt beim Tippen nichts
  const strich = <span className="hero-strich" aria-hidden="true" />
  const getipptesStueck = (text, n, mitStrich) => <>{text.slice(0, n)}{mitStrich && strich}<span style={{ opacity: 0 }}>{text.slice(n)}</span></>

  const c = {
    cyan: 'var(--cyan)',
    cyanGlow: 'var(--cyan-glow)',
    cyanBorder: 'var(--cyan-border)',
    cyanBorderStrong: 'var(--cyan-border-strong)',
    cyanBg: 'var(--cyan-bg-soft)',
    bg0: 'var(--bg-0)',
    bg1: 'var(--bg-1)',
    bg2: 'var(--bg-2)',
    text0: 'var(--text-0)',
    text1: 'var(--text-1)',
    text2: 'var(--text-2)',
    text3: 'var(--text-3)',
  }

  const fontDisplay = "'Space Grotesk', system-ui, sans-serif"
  const fontMono = "'JetBrains Mono', ui-monospace, monospace"
  const ease = 'cubic-bezier(0.22, 0.61, 0.36, 1)'

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'transparent',
    }}>
      {/* Grid Background */}
      {istDunkel && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 80%)',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 80%)',
          pointerEvents: 'none',
        }} />
      )}

      {/* Orbs */}
      {istDunkel && (
        <>
          <div style={{
            position: 'absolute', top: '-200px', right: '-150px',
            width: '600px', height: '600px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.18) 0%, transparent 60%)',
            filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0,
          }} />
          <div style={{
            position: 'absolute', bottom: '-250px', left: '-200px',
            width: '700px', height: '700px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.10) 0%, transparent 60%)',
            filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0,
          }} />
        </>
      )}

      {/* Hero photo — Layer 1: main */}
      <div
        ref={photoBgRef}
        style={{
          position: 'absolute', top: '0px', right: '0%', bottom: 0,
          width: '58%', maxWidth: '900px', zIndex: 3,
          pointerEvents: 'none',
          opacity: istDunkel ? 0 : 0.5,
          transform: 'translateX(40px)',
          transition: 'opacity 1.4s ease, transform 2s ease',
        }}
        className="photo-bg"
      >
        <img
          src="/Neues Header Bild.jpg"
          alt=""
          aria-hidden="true"
          style={{
            width: '115%', height: '115%',
            objectFit: 'cover', objectPosition: 'top center',
            filter: istDunkel
              ? 'grayscale(15%) contrast(1.05) brightness(0.88)'
              : 'grayscale(5%) contrast(1.02) brightness(0.95)',
            WebkitMaskImage: istDunkel
              ? 'linear-gradient(90deg, transparent 0%, transparent 10%, black 60%)'
              : 'linear-gradient(90deg, transparent 0%, transparent 10%, white 60%)',
            maskImage: istDunkel
              ? 'linear-gradient(90deg, transparent 0%, transparent 10%, black 60%)'
              : 'linear-gradient(90deg, transparent 0%, transparent 10%, white 60%)',
          }}
        />
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 3 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 680px)',
          alignItems: 'center',
        }}>
          {/* Left */}
          <div>
            {/* Headline */}
            <h1 aria-label={zeilen.join(' ')} style={{
              fontFamily: fontDisplay,
              fontSize: 'clamp(2.9rem, 7.4vw, 6.4rem)',
              fontWeight: 600,
              letterSpacing: '-0.045em',
              lineHeight: 1.04,
              margin: '0 0 28px',
              color: 'var(--text-0)',
            }}>
              <span aria-hidden="true" style={{ display: 'block' }}>{getipptesStueck(zeilen[0], getippt, getippt < zeilen[0].length)}</span>
              <span aria-hidden="true" style={{ display: 'block', color: c.cyan, textShadow: '0 0 32px var(--cyan-glow)' }}>
                {getipptesStueck(zeilen[1], Math.max(0, getippt - zeilen[0].length), getippt >= zeilen[0].length && !fertig)}
              </span>
            </h1>

            {/* Role */}
            <div style={{
              fontFamily: fontMono,
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
              minHeight: '1.5em',
              opacity: fertig ? 1 : 0,
              transition: 'opacity .3s',
            }}>
              <span style={{ color: c.text3 }}>{t.hero.roleLabel}</span>
              <span style={{ color: c.cyan }}>{t.hero.roles[rolle]?.slice(0, rollenLaenge)}{strich}</span>
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center', marginTop: '48px' }}>
                <a href="#projects" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  padding: '14px 26px', fontFamily: fontMono, fontSize: '13px',
                  letterSpacing: '0.04em', textTransform: 'uppercase',
                  borderRadius: '10px', border: '1px solid transparent',
                  background: c.cyan, color: c.bg0, fontWeight: 600,
                  boxShadow: `0 4px 20px rgba(34,211,238,0.25)`,
                  textDecoration: 'none', transition: `all 0.3s ${ease}`,
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#00fff5'
                    e.currentTarget.style.boxShadow = '0 0 32px rgba(34,211,238,0.55), 0 0 60px rgba(34,211,238,0.25)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = c.cyan
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(34,211,238,0.25)'
                    e.currentTarget.style.transform = 'none'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                  {t.hero.cta.projects}
                </a>

                <a href="#contact" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  padding: '14px 26px', fontFamily: fontMono, fontSize: '13px',
                  letterSpacing: '0.04em', textTransform: 'uppercase',
                  borderRadius: '10px', border: `1px solid ${c.cyanBorderStrong}`,
                  background: 'transparent', color: c.cyan,
                  textDecoration: 'none', transition: `all 0.3s ${ease}`,
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = c.cyanBg
                    e.currentTarget.style.borderColor = c.cyan
                    e.currentTarget.style.boxShadow = `0 0 12px ${c.cyanGlow}`
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = c.cyanBorderStrong
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.transform = 'none'
                  }}
                >
                  {t.hero.cta.contact}
                </a>

                <button onClick={() => setShowResumeModal(true)} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  padding: '14px 26px', fontFamily: fontMono, fontSize: '13px',
                  letterSpacing: '0.04em', textTransform: 'uppercase',
                  borderRadius: '10px', border: `1px solid var(--cyan-border)`,
                  background: 'var(--bg-2)', color: 'var(--text-2)',
                  cursor: 'pointer', transition: `all 0.3s ${ease}`,
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = c.cyan
                    e.currentTarget.style.borderColor = c.cyanBorderStrong
                    e.currentTarget.style.background = c.bg2
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--text-2)'
                    e.currentTarget.style.borderColor = 'var(--cyan-border)'
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7,10 12,15 17,10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  CV
                </button>
              </div>

            {/* Availability Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                fontFamily: fontMono, fontSize: '13px', letterSpacing: '0.16em',
                textTransform: 'uppercase', color: c.cyan, marginTop: '36px',
                
              }}>
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: c.cyan,
                  boxShadow: `0 0 12px ${c.cyanGlow}, 0 0 20px ${c.cyanGlow}`,
                  display: 'inline-block',
                  animation: 'badgeDotPulse 2s ease-in-out infinite',
                }} />
                {language === 'de' ? 'Offen für neue Aufgaben' : 'Open to new roles'}
              </div>

            {/* Hinweis aufs Spiel */}
            <div>
              <a className="hero-spiel" href="https://eeraj-world.vercel.app" target="_blank" rel="noreferrer">
                <img src="/spiel-klein.webp" alt="" width="72" height="46" />
                <span><b>{language === 'de' ? 'Neu' : 'New'}</b>{language === 'de' ? 'Mein Portfolio als Spiel' : 'My portfolio as a game'}</span>
                <i aria-hidden="true">{'\u25ba'}</i>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll" style={{
        position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        fontFamily: fontMono, fontSize: '11px', letterSpacing: '0.2em',
        color: c.text3, textTransform: 'uppercase', zIndex: 3,
      }}>
        scroll
        <div style={{
          width: '1px', height: '40px',
          background: `linear-gradient(180deg, ${c.cyan}, transparent)`,
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </div>

      {/* Keyframes via style tag — safe in Vite */}
      <style>{`
        @keyframes heroPing {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.6); opacity: 0.6; }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 0.6; }
          50% { transform: scaleY(1.3); opacity: 1; }
        }
        @keyframes badgeDotPulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 12px rgba(34,211,238,0.45), 0 0 20px rgba(34,211,238,0.45);
          }
          50% {
            transform: scale(1.3);
            box-shadow: 0 0 16px rgba(34,211,238,0.65), 0 0 32px rgba(34,211,238,0.55);
          }
        }
        .photo-bg.photo-in {
          opacity: 0.35 !important;
          transform: translateX(0) !important;
        }
        .photo-bg.photo-glitch img {
          animation: photoGlitch 0.5s steps(1) forwards;
        }
        @keyframes photoGlitch {
          0%   { transform: translateX(0)    skewX(0deg);   filter: brightness(1)   saturate(1);   opacity: 1; }
          8%   { transform: translateX(-9px) skewX(-3deg);  filter: brightness(1.6) saturate(0)    hue-rotate(180deg); opacity: 0.85; }
          16%  { transform: translateX(7px)  skewX(2deg);   filter: brightness(0.7) saturate(2)    hue-rotate(-90deg); opacity: 1; }
          24%  { transform: translateX(-5px) skewX(0deg);   filter: brightness(1.3) saturate(0.5); opacity: 0.9; }
          32%  { transform: translateX(4px)  skewX(1deg);   filter: brightness(1)   saturate(1);   opacity: 1; }
          40%  { transform: translateX(-2px) skewX(-1deg);  filter: brightness(1.1) hue-rotate(30deg); opacity: 0.95; }
          50%  { transform: translateX(3px)  skewX(0deg);   filter: brightness(0.9) saturate(1.5); opacity: 1; }
          60%  { transform: translateX(-1px) skewX(0.5deg); filter: brightness(1)   saturate(1);   opacity: 0.98; }
          100% { transform: translateX(0)    skewX(0deg);   filter: brightness(1)   saturate(1);   opacity: 1; }
        }
        .hero-strich { display: inline-block; width: .07em; min-width: 2px; height: .82em; margin: 0 -.07em 0 0; vertical-align: -.06em; background: var(--cyan); box-shadow: 0 0 14px var(--cyan-glow); animation: heroStrich 1s steps(1) infinite; }
        @keyframes heroStrich { 50% { opacity: 0; } }
        .hero-spiel { --lila: #c084fc; --lila-weich: rgba(192,132,252,.45); display: inline-flex; align-items: center; gap: 14px; margin-top: 24px; padding: 6px 18px 6px 6px; border-radius: 14px; border: 1px solid var(--lila-weich); background: var(--bg-2); color: var(--text-0); font: 500 15px 'Space Grotesk', system-ui, sans-serif; text-decoration: none; transition: border-color .2s, box-shadow .2s; }
        [data-theme="light"] .hero-spiel { --lila: #7e22ce; --lila-weich: rgba(126,34,206,.4); }
        .hero-spiel img { display: block; border-radius: 9px; }
        .hero-spiel b { margin-right: 10px; padding: 3px 9px; border-radius: 99px; background: var(--lila); color: var(--bg-0); font-size: 12px; font-weight: 600; }
        .hero-spiel i { font-style: normal; font-size: 12px; color: var(--lila); transition: translate .2s; }
        @media (max-width: 640px) { .hero-spiel { gap: 10px; padding-right: 12px; font-size: 14px; white-space: nowrap; } .hero-spiel i { display: none; } .hero-spiel img { width: 50px; height: 32px; } .hero-spiel b { margin-right: 7px; } .hero-scroll { display: none !important; } }
        .hero-spiel:hover { border-color: var(--lila); box-shadow: 0 0 24px var(--lila-weich); }
        .hero-spiel:hover i { translate: 4px 0; }
        .hero-spiel:focus-visible { outline: 3px solid var(--lila); outline-offset: 3px; }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Resume Language Selection Modal - Cyberpunk Style */}
      {showResumeModal && (
        <div onClick={() => setShowResumeModal(false)} style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.9)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(12px)',
          animation: 'modalFadeIn 0.3s ease-out'
        }}>
          <style>{`
            @keyframes modalFadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes modalSlideIn {
              from {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.9) translateY(20px);
              }
              to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1) translateY(0);
              }
            }
            @keyframes glitchPulse {
              0%, 100% { box-shadow: 0 0 20px rgba(34,211,238,0.3), 0 0 40px rgba(34,211,238,0.1); }
              50% { box-shadow: 0 0 30px rgba(34,211,238,0.5), 0 0 60px rgba(34,211,238,0.2); }
            }
            @keyframes scanline {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(100%); }
            }
            .cv-modal-content {
              animation: modalSlideIn 0.4s cubic-bezier(0.22, 0.61, 0.36, 1);
            }
            .cv-button:hover {
              animation: glitchPulse 0.6s ease-in-out infinite;
            }
            .cv-grid-bg {
              background-image:
                linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px);
              background-size: 32px 32px;
            }
          `}</style>

          <div onClick={e => e.stopPropagation()} className="cv-modal-content" style={{
            position: 'absolute', left: '50%', top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(10,10,20,0.95)',
            borderRadius: '16px', padding: '48px',
            maxWidth: '540px', width: '90%',
            border: '2px solid var(--cyan)',
            boxShadow: '0 0 60px rgba(34,211,238,0.4), inset 0 0 60px rgba(34,211,238,0.05)',
            textAlign: 'center',
            overflow: 'hidden',
            backdropFilter: 'blur(20px)'
          }}>
            {/* Scanline Effect */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, transparent 0%, rgba(34,211,238,0.03) 50%, transparent 100%)',
              animation: 'scanline 3s linear infinite',
              pointerEvents: 'none', zIndex: 0
            }} />

            {/* Grid Background */}
            <div className="cv-grid-bg" style={{
              position: 'absolute', inset: 0, opacity: 0.3,
              pointerEvents: 'none', zIndex: 0
            }} />

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Header */}
              <div style={{
                display: 'inline-block', marginBottom: '8px',
                padding: '6px 16px',
                background: 'rgba(34,211,238,0.1)',
                border: '1px solid var(--cyan)',
                borderRadius: '20px',
                fontFamily: fontMono, fontSize: '11px',
                letterSpacing: '0.1em',
                color: 'var(--cyan)',
                textTransform: 'uppercase'
              }}>
                {language === 'de' ? 'SYSTEM_AUSGABE' : 'SYSTEM_OUTPUT'}
              </div>

              <h2 style={{
                color: 'var(--text-2)', marginBottom: '12px',
                fontFamily: fontDisplay, fontSize: '28px',
                fontWeight: '700',
                textShadow: '0 0 30px rgba(34,211,238,0.5)'
              }}>
                {language === 'de' ? 'LEBENSLAUF' : 'RESUME'}
              </h2>

              <p style={{
                color: 'var(--text-3)', marginBottom: '36px',
                fontSize: '14px',
                fontFamily: fontMono,
                letterSpacing: '0.05em'
              }}>
                {language === 'de' ? 'STAND NOVEMBER 2026' : 'AS OF NOVEMBER 2026, IN GERMAN'}
              </p>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <a href="/Eeraj_Jan_CV.pdf" download className="cv-button"
                  style={{
                    flex: 1, padding: '20px 28px',
                    background: 'linear-gradient(135deg, rgba(34,211,238,0.15) 0%, rgba(34,211,238,0.05) 100%)',
                    color: 'var(--cyan)',
                    textDecoration: 'none', borderRadius: '12px',
                    fontWeight: '700', fontFamily: fontDisplay,
                    fontSize: '16px', letterSpacing: '0.05em',
                    transition: 'all 0.3s cubic-bezier(0.22, 0.61, 0.36, 1)',
                    border: '2px solid var(--cyan)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center', gap: '10px'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(34,211,238,0.4)'
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(34,211,238,0.25) 0%, rgba(34,211,238,0.1) 100%)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(34,211,238,0.15) 0%, rgba(34,211,238,0.05) 100%)'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '12px', opacity: 0.7, fontWeight: '400' }}>DOWNLOAD</div>
                    <div>{language === 'de' ? 'Lebenslauf als PDF' : 'Resume as PDF'}</div>
                  </div>
                </a>
              </div>

              {/* Close Button */}
              <button onClick={() => setShowResumeModal(false)} style={{
                marginTop: '28px', padding: '10px 24px',
                background: 'transparent', color: 'var(--text-3)',
                border: '1px solid var(--cyan-border)',
                borderRadius: '8px', cursor: 'pointer',
                fontFamily: fontMono, fontSize: '11px',
                letterSpacing: '0.1em',
                transition: 'all 0.3s',
                opacity: 0.6
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.opacity = '1'
                  e.currentTarget.style.borderColor = 'var(--cyan)'
                  e.currentTarget.style.color = 'var(--cyan)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.opacity = '0.6'
                  e.currentTarget.style.borderColor = 'var(--cyan-border)'
                  e.currentTarget.style.color = 'var(--text-3)'
                }}
              >
                [ESC]
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Hero
