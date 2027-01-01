import { useLanguage } from '../Context/LanguageContext'

const texte = {
  de: { neu: 'Neu', dach: 'Pixel Portfolio', titel: 'Mein Portfolio gibt es auch als Spiel', text: 'Lauf mit mir und meinen drei Katzen durchs Raumschiff und entdecke Skills, Projekte und mehr.', knopf: 'Jetzt spielen' },
  en: { neu: 'New', dach: 'Pixel portfolio', titel: 'My portfolio is also a game', text: 'Walk through the spaceship with me and my three cats and discover skills, projects and more.', knopf: 'Play now' },
}

// Kurze News zwischen Startseite und Über mich: Eeraj und die Katzen laufen durchs Raumschiff (Sprites aus Eeraj World)
export default function GameTeaser() {
  const { language } = useLanguage()
  const t = texte[language]
  return (
    <section className="boden gt">
      <div className="gt-innen reveal">
        <a className="gt-bild" href="https://eeraj-world.vercel.app" target="_blank" rel="noreferrer" aria-label={t.knopf} tabIndex={-1}>
          <span className="gt-sterne" /><span className="gt-wand" /><span className="gt-decke" /><span className="gt-flur" />
          <span className="gt-trupp">
            {['yuna', 'mizu', 'yuki', 'eeraj'].map(n => <i key={n} className={`gt-${n}`} style={{ backgroundImage: `url(/lauf/${n}.webp)` }} />)}
          </span>
          <b>PRESS START</b>
        </a>
        <div>
          <p className="gt-news"><span>{t.neu}</span>{t.dach}</p>
          <h2>{t.titel}</h2>
          <p className="gt-text">{t.text}</p>
          <a className="gt-knopf" href="https://eeraj-world.vercel.app" target="_blank" rel="noreferrer">{'\u25ba'} {t.knopf}</a>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        .gt { padding: 130px 0 190px; }
        .gt-innen { max-width: 1400px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
        .gt-bild { --s: 1; position: relative; display: block; height: 340px; overflow: hidden; border-radius: 20px; background: #060b12; border: 1px solid var(--cyan-border-strong); }
        .gt-bild > span { position: absolute; display: block; }
        .gt-sterne { inset: 0 0 90px; background:
          radial-gradient(circle, #fff 1px, transparent 1.6px) 0 0 / 97px 71px,
          radial-gradient(circle, #7fdfff 1px, transparent 1.6px) 31px 22px / 143px 89px,
          radial-gradient(circle, #bdf3ff 1.4px, transparent 2px) 60px 40px / 211px 131px; animation: gtSterne 26s linear infinite; }
        /* Fensterreihe im Gang: Rahmen laufen vorbei, dahinter die Sterne */
        .gt-wand { inset: 0 0 90px; background: linear-gradient(90deg, #1b2733 0 30px, #2a3a49 30px 34px, transparent 34px 256px, #2a3a49 256px) 0 0 / 260px 100%; animation: gtWand 5.2s linear infinite; }
        .gt-decke { inset: 0 0 90px; background: linear-gradient(#1b2733, #1b2733) 0 0 / 100% 34px no-repeat, linear-gradient(#22d3ee, #22d3ee) 0 34px / 100% 2px no-repeat, linear-gradient(#22303d, #1b2733) 0 100% / 100% 72px no-repeat; }
        .gt-flur { inset: auto 0 0; height: 90px; border-top: 3px solid #2a3a49; background:
          linear-gradient(90deg, rgba(34,211,238,0.2) 0 3px, transparent 3px) 0 0 / 130px 100%, linear-gradient(#16212c, #0a1017); animation: gtWand 2.6s linear infinite; }
        .gt-trupp { left: 50%; bottom: 44px; width: 560px; margin-left: -280px; height: 230px; transform-origin: 50% 100%; transform: scale(1.12); }
        .gt-trupp i { position: absolute; bottom: 0; background-size: 400% 100%; animation: gtLauf 0.72s steps(4) infinite; filter: drop-shadow(0 6px 5px rgba(0,0,0,.5)); }
        .gt-eeraj { right: 30px; height: 220px; aspect-ratio: 183 / 380; }
        .gt-yuki { right: 196px; height: 100px; aspect-ratio: 130 / 170; animation-delay: -.2s !important; }
        .gt-mizu { right: 318px; height: 96px; aspect-ratio: 113 / 170; animation-delay: -.45s !important; }
        .gt-yuna { right: 418px; height: 76px; aspect-ratio: 161 / 130; animation-delay: -.32s !important; }
        .gt-bild b { position: absolute; left: 0; right: 0; bottom: 14px; text-align: center; font: 400 14px 'Press Start 2P', monospace; color: #fff; animation: gtBlink 1.4s steps(2) infinite; }
        @keyframes gtLauf { to { background-position-x: 133.3333%; } }
        @keyframes gtWand { to { background-position-x: -260px; } }
        @keyframes gtSterne { to { background-position: -97px 0, -112px 22px, -151px 40px; } }
        @keyframes gtBlink { 50% { opacity: .25; } }
        .gt-news { display: flex; align-items: center; gap: 12px; margin: 0 0 16px; font-size: 15px; color: var(--text-2); }
        .gt-news span { padding: 4px 10px; border-radius: 99px; border: 1px solid var(--cyan); color: var(--cyan); font-size: 13px; font-weight: 600; }
        .gt h2 { margin: 0; font: 600 clamp(2rem, 3.6vw, 3.2rem)/1.06 'Space Grotesk', system-ui, sans-serif; letter-spacing: -0.03em; text-wrap: balance; color: var(--text-0); }
        .gt-text { margin: 18px 0 0; max-width: 46ch; font-size: 17px; line-height: 1.6; color: var(--text-1); }
        .gt-knopf { display: inline-flex; align-items: center; min-height: 48px; margin-top: 26px; padding: 0 22px; border-radius: 10px; background: var(--cyan); color: var(--bg-0); font-weight: 600; text-decoration: none; transition: filter .2s; }
        .gt-knopf:hover { filter: brightness(1.12); }
        .gt-knopf:focus-visible { outline: 3px solid var(--cyan); outline-offset: 3px; }
        @media (max-width: 820px) { .gt { padding: 90px 0 150px; } .gt-innen { grid-template-columns: minmax(0, 1fr); } .gt-bild { height: 260px; } .gt-trupp { transform: scale(.66); bottom: 40px; } }
        @media (prefers-reduced-motion: reduce) { .gt-bild *, .gt-trupp i { animation: none !important; } }
      `}</style>
    </section>
  )
}
