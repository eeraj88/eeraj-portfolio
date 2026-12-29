import { useState } from 'react'
import { useLanguage } from '../Context/LanguageContext'
import translationsDe from '../translations/de'
import translationsEn from '../translations/en'

const translations = { de: translationsDe, en: translationsEn }
const youtubeVideoId = 'NGS0H2DRKo8'

// Vorstellungsvideo: YouTube wird erst beim Klick geladen
export default function Video() {
  const { language } = useLanguage()
  const t = translations[language].about
  const [videoAn, setVideoAn] = useState(false)
  return (
    <section id="video" className="video-teil">
      <div className="container video-grid">
        <div className="reveal">
          <h2 className="pk-titel video-titel">{t.video[0]} <em>{t.video[1]}</em></h2>
          <p className="video-text">{t.video[2]}</p>
        </div>
        <div className="about-video reveal">
          {videoAn ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1&rel=0&playsinline=1`}
              title={t.videoTitle}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button type="button" className="about-play" onClick={() => setVideoAn(true)} aria-label={t.videoTitle}>
              <img src="/Neues Header Bild.jpg" alt="" />
              <span className="about-play-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="about-play-text">{t.videoLabel}</span>
            </button>
          )}
        </div>
      </div>

      <style>{`
        .video-grid { display: grid; grid-template-columns: 1fr 340px; gap: 64px; align-items: center; }
        .video-titel { font-size: clamp(2.6rem, 6.4vw, 5.6rem); }
        .video-text { margin: 0; font-size: 18px; line-height: 1.5; color: var(--text-1); }
        @media (max-width: 820px) { .video-grid { grid-template-columns: 1fr; gap: 32px; } .about-video { max-width: 320px; justify-self: center; } }
        .about-video {
          width: 100%;
          aspect-ratio: 9 / 16;
          border-radius: var(--r-lg, 16px);
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(34,211,238,0.55);
          box-shadow:
            0 0 0 1px rgba(34,211,238,0.2),
            0 0 24px rgba(34,211,238,0.35),
            0 0 60px rgba(34,211,238,0.15),
            0 8px 40px rgba(0,0,0,0.6);
          animation: videoGlow 3s ease-in-out infinite;
        }
        @keyframes videoGlow {
          0%,100% { box-shadow: 0 0 0 1px rgba(34,211,238,0.2), 0 0 24px rgba(34,211,238,0.35), 0 0 60px rgba(34,211,238,0.15), 0 8px 40px rgba(0,0,0,0.6); border-color: rgba(34,211,238,0.55); }
          50%      { box-shadow: 0 0 0 1px rgba(34,211,238,0.3), 0 0 36px rgba(34,211,238,0.5),  0 0 80px rgba(34,211,238,0.22), 0 8px 40px rgba(0,0,0,0.6); border-color: rgba(34,211,238,0.75); }
        }
        .about-video img { width: 100%; height: 100%; object-fit: cover; object-position: 48% center; display: block; }
        .about-video iframe { width: 100%; height: 100%; border: 0; display: block; }
        .about-play {
          position: relative; display: block; width: 100%; height: 100%;
          padding: 0; border: 0; background: none; cursor: pointer;
        }
        .about-play::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.75) 100%);
        }
        .about-play-icon {
          position: absolute; top: 74%; left: 50%; z-index: 1;
          width: 72px; height: 72px; margin: -36px 0 0 -36px; padding-left: 4px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%; background: #22d3ee; color: #05070a;
          box-shadow: 0 0 32px rgba(34,211,238,0.6);
          transition: transform 0.25s;
        }
        .about-play:hover .about-play-icon { transform: scale(1.08); }
        .about-play:focus-visible { outline: 3px solid var(--cyan); outline-offset: -3px; }
        .about-play-text {
          position: absolute; left: 16px; right: 16px; bottom: 20px; z-index: 1;
          color: #fff; font-family: 'Space Grotesk', system-ui, sans-serif; font-size: 17px; font-weight: 600; text-align: center;
        }
        .about-video::before {
          content: ""; position: absolute; inset: 0;
          border-radius: var(--r-lg, 16px);
          pointer-events: none;
          box-shadow: inset 0 0 0 1px rgba(34,211,238,0.25);
          z-index: 2;
        }

      `}</style>
    </section>
  )
}
