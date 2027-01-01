import { useLanguage } from '../Context/LanguageContext'
import translationsDe from '../translations/de'
import translationsEn from '../translations/en'
import { zertifikate } from '../data/zertifikate'

const translations = {
  de: translationsDe,
  en: translationsEn
}

function About() {
  const { language } = useLanguage()
  const t = translations[language]

  const highlights = t.about.highlights

  return (
    <section id="about" className="boden py-20 px-4">
      <div className="container">
        {/* Section Head */}
        <div className="section-head reveal">
          <span className="eyebrow">01 — About</span>
          <h2 className="section-title">
            {t.about.titlePre}<em>{t.about.titleEm}</em>
          </h2>
        </div>

        {/* About Grid */}
        <div className="about-grid">
          {/* Body - NEUES DESIGN Styling */}
          <div className="about-body reveal">
            <h3>{t.about.heading}</h3>

            <p style={{ maxWidth: '72ch' }}>{t.about.body1}</p>

            <p className="about-now"><span>{t.about.nowLabel}</span> {t.about.now}</p>

            {/* Highlight Tags - NEUES DESIGN */}
            <div className="about-tags">
              {highlights.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="zahlen">
              {t.about.stats.map(([value, label], i) => (
                <div
                  key={i}
                  style={{
                    position: 'relative',
                    padding: '24px 20px 22px',
                    background: 'linear-gradient(160deg, var(--bg-2) 0%, var(--bg-3) 100%)',
                    border: '1px solid var(--cyan-border)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--cyan-border-strong)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = 'var(--shadow-card), var(--glow-sm)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--cyan-border)'
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* corner glow */}
                  <div style={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
                    background: 'radial-gradient(circle at 100% 0%, rgba(34,211,238,0.12) 0%, transparent 55%)',
                  }} />
                  <span style={{
                    position: 'absolute', top: '16px', right: '18px',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
                    letterSpacing: '0.22em', color: 'var(--text-3)',
                  }}>
                    0{i + 1}
                  </span>
                  <div style={{
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    fontSize: '2.4rem', fontWeight: 600,
                    color: 'var(--cyan)',
                    textShadow: '0 0 24px var(--cyan-glow)',
                    lineHeight: 1, marginBottom: '8px',
                    position: 'relative', zIndex: 1,
                  }}>{value}</div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px', letterSpacing: '0.14em',
                    color: 'var(--text-2)', textTransform: 'uppercase',
                    position: 'relative', zIndex: 1,
                  }}>{label}</div>
                  <div style={{
                    fontSize: '12px', color: 'var(--text-3)',
                    marginTop: '6px', position: 'relative', zIndex: 1,
                  }}>{t.about.statSub}</div>
                </div>
              ))}
            </div>

            <h4 className="zert-titel">{t.about.zertifikate}</h4>
            <ul className="zert">
              {zertifikate.map(z => {
                const en = language === 'en'
                const ziel = z.link || z.bild
                const inhalt = <><b>{(en && z.nameEn) || z.name}</b><small>{(en && z.vonEn) || z.von}{ziel && <em>{z.link ? t.about.pruefen : t.about.ansehen} ↗</em>}</small></>
                return <li key={z.name}>{ziel ? <a href={ziel} target="_blank" rel="noreferrer">{inhalt}</a> : <div>{inhalt}</div>}</li>
              })}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .section-alt { background: var(--bg-0); }
        .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 3; }
        section { padding: var(--sp-24, 6rem) 0; position: relative; }

        .section-head { margin-bottom: 56px; }
        .eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--font-mono, 'JetBrains Mono', monospace);
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--cyan);
        }
        .eyebrow::before {
          content: ""; width: 24px; height: 1px; background: var(--cyan);
          box-shadow: 0 0 6px var(--cyan-glow);
        }
        .section-title {
          font-family: var(--font-display, 'Space Grotesk', system-ui, sans-serif);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 600;
          letter-spacing: -0.025em;
          line-height: 1.05;
          margin: 16px 0 12px;
          color: var(--text-0);
        }
        .section-title em {
          font-style: normal;
          color: var(--cyan);
          text-shadow: 0 0 24px var(--cyan-glow);
        }

        .about-grid { display: block; }

        .about-body h3 {
          font-family: var(--font-display, 'Space Grotesk', system-ui, sans-serif);
          font-size: 28px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-0);
          margin: 0 0 20px;
        }
        .about-body p {
          color: var(--text-2);
          font-size: 16px;
          line-height: 1.75;
          margin: 0 0 18px;
        }
        .about-body strong { color: var(--cyan); font-weight: 500; }

        .about-body .about-now {
          border-left: 2px solid var(--cyan); padding: 4px 0 4px 16px; color: var(--text-1);
        }
        .about-now span { color: var(--cyan); font-family: 'JetBrains Mono', monospace; font-size: 13px; }

        .zahlen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 8px; }
        @media (max-width: 640px) { .zahlen { grid-template-columns: 1fr; gap: 10px; } }
        .zert-titel { margin: 36px 0 14px; font: 600 18px 'Space Grotesk', system-ui, sans-serif; color: var(--text-0); }
        .zert { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 16px; }
        @media (max-width: 960px) { .zert { grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); } }
        .zert a, .zert div { display: block; padding-left: 14px; border-left: 2px solid var(--cyan-border-strong); color: inherit; text-decoration: none; }
        .zert b { display: block; font-size: 16px; font-weight: 500; color: var(--text-0); }
        .zert small { display: block; margin-top: 3px; font-size: 14px; color: var(--text-2); }
        .zert em { margin-left: 10px; white-space: nowrap; font-style: normal; color: var(--cyan); }
        .zert a { transition: border-color .2s; }
        .zert a:hover { border-color: var(--cyan); }
        .zert a:hover em { text-decoration: underline; text-underline-offset: 3px; }
        .zert a:focus-visible { outline: 2px solid var(--cyan); outline-offset: 5px; }
        .about-tags {
          display: flex; flex-wrap: wrap; gap: 10px;
          margin: 28px 0 36px;
        }
        .tag {
          font-family: var(--font-mono, 'JetBrains Mono', monospace);
          font-size: 12px;
          padding: 7px 14px;
          border-radius: var(--r-full, 9999px);
          background: var(--cyan-bg-soft);
          border: 1px solid var(--cyan-border);
          color: var(--cyan);
          transition: all 0.25s var(--ease, cubic-bezier(0.22, 0.61, 0.36, 1));
        }
        .tag:hover {
          border-color: var(--cyan);
          background: var(--cyan-bg-soft);
          box-shadow: var(--glow-sm);
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          padding: 0;
          background: transparent;
          border: none;
        }
        @media (max-width: 640px) { .stats { grid-template-columns: 1fr; } }
        .stat {
          position: relative;
          text-align: left;
          padding: 24px 22px 22px;
          background: linear-gradient(160deg, var(--bg-2) 0%, var(--bg-3) 100%);
          border: 1px solid var(--cyan-border);
          border-radius: var(--r-lg, 16px);
          overflow: hidden;
          transition: all 0.3s var(--ease, cubic-bezier(0.22, 0.61, 0.36, 1));
        }
        .stat::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 100% 0%, var(--stat-glow, rgba(34,211,238,0.18)) 0%, transparent 55%);
          opacity: 0.7;
          pointer-events: none;
          transition: opacity 0.3s var(--ease, cubic-bezier(0.22, 0.61, 0.36, 1));
        }
        .stat:hover {
          border-color: var(--cyan-border-strong, rgba(34, 211, 238, 0.55));
          transform: translateY(-3px);
          box-shadow: 0 14px 36px rgba(0,0,0,0.5), 0 0 28px var(--stat-glow, rgba(34,211,238,0.15));
        }
        .stat:hover::after { opacity: 1; }
        .stat-icon {
          width: 36px; height: 36px;
          border-radius: 10px;
          display: inline-flex; align-items: center; justify-content: center;
          background: rgba(34,211,238,0.08);
          border: 1px solid var(--cyan-border-strong, rgba(34, 211,238, 0.55));
          color: #22d3ee;
          margin-bottom: 18px;
          box-shadow: 0 0 18px var(--cyan-glow, rgba(34, 211,238, 0.45));
          position: relative; z-index: 1;
          font-size: 18px;
        }
        .stat-num {
          position: absolute; top: 18px; right: 20px;
          font-family: var(--font-mono, 'JetBrains Mono', monospace);
          font-size: 10px;
          letter-spacing: 0.22em;
          color: var(--text-3, #71717a);
          z-index: 1;
        }
        .stat-value {
          font-family: var(--font-display, 'Space Grotesk', system-ui, sans-serif);
          font-size: 2.6rem;
          font-weight: 600;
          color: var(--cyan);
          text-shadow: 0 0 24px var(--cyan-glow);
          line-height: 1;
          margin-bottom: 8px;
          position: relative; z-index: 1;
        }
        .stat-label {
          font-family: var(--font-mono, 'JetBrains Mono', monospace);
          font-size: 11px;
          letter-spacing: 0.14em;
          color: var(--text-2);
          text-transform: uppercase;
          position: relative; z-index: 1;
        }
        .stat-sub {
          font-size: 12px;
          color: var(--text-3);
          margin-top: 8px;
          position: relative; z-index: 1;
          line-height: 1.4;
        }

        .reveal {
          opacity: 0; transform: translateY(24px);
          transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
        }
        .reveal.in { opacity: 1; transform: translateY(0); }
      `}</style>
    </section>
  )
}

export default About
