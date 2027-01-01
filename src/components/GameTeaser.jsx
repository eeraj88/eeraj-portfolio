import { useLanguage } from '../Context/LanguageContext'

const texte = {
  de: { neu: 'Neu', dach: 'Pixel Portfolio', titel: 'Mein Portfolio gibt es auch als Spiel', text: 'Lauf mit mir und meinen drei Katzen durchs Raumschiff und entdecke Skills, Projekte und mehr.', knopf: 'Jetzt spielen' },
  en: { neu: 'New', dach: 'Pixel portfolio', titel: 'My portfolio is also a game', text: 'Walk through the spaceship with me and my three cats and discover skills, projects and more.', knopf: 'Play now' },
}

// Kompakte News-Karte zwischen Startseite und Über mich, mit einem echten Bild aus dem Spiel
export default function GameTeaser() {
  const { language } = useLanguage()
  const t = texte[language]
  return (
    <section className="gt">
      <a className="gt-karte reveal" href="https://eeraj-world.vercel.app" target="_blank" rel="noreferrer">
        <img src="/spiel-lobby.webp" alt="" width="1060" height="680" loading="lazy" />
        <div>
          <p className="gt-news"><span>{t.neu}</span>{t.dach}</p>
          <h2>{t.titel}</h2>
          <p className="gt-text">{t.text}</p>
          <span className="gt-knopf">{'\u25ba'} {t.knopf}</span>
        </div>
      </a>

      <style>{`
        .gt { position: relative; padding: 110px 24px 130px; }
        .gt-karte { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: center; max-width: 1040px; margin: 0 auto; overflow: hidden; border-radius: 24px; border: 1px solid var(--cyan-border-strong); background: var(--bg-2); color: inherit; text-decoration: none; }
        .gt-karte img { display: block; width: 100%; height: 100%; min-height: 320px; object-fit: cover; object-position: 50% 30%; }
        .gt-karte > div { padding: 36px clamp(24px, 4vw, 48px); }
        .gt-news { display: flex; align-items: center; gap: 12px; margin: 0 0 14px; font-size: 15px; color: var(--text-2); }
        .gt-news span { padding: 4px 10px; border-radius: 99px; background: var(--cyan); color: var(--bg-0); font-size: 13px; font-weight: 600; }
        .gt h2 { margin: 0; font: 600 clamp(1.6rem, 2.6vw, 2.2rem)/1.12 'Space Grotesk', system-ui, sans-serif; letter-spacing: -0.02em; text-wrap: balance; color: var(--text-0); }
        .gt-text { margin: 14px 0 0; font-size: 16px; line-height: 1.6; color: var(--text-1); }
        .gt-knopf { display: inline-flex; align-items: center; min-height: 46px; margin-top: 22px; padding: 0 20px; border-radius: 10px; background: var(--cyan); color: var(--bg-0); font-weight: 600; transition: filter .2s; }
        .gt-karte:hover .gt-knopf { filter: brightness(1.12); }
        .gt-karte:focus-visible { outline: 3px solid var(--cyan); outline-offset: 4px; }
        @media (max-width: 760px) { .gt { padding: 70px 16px 90px; } .gt-karte { grid-template-columns: minmax(0, 1fr); } .gt-karte img { min-height: 0; aspect-ratio: 16 / 10; } .gt-karte > div { padding: 24px 22px 28px; } }
      `}</style>
    </section>
  )
}
