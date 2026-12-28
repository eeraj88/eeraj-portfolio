import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { DEMO, LINK, konsolenLink, neueId, speichereKommentar } from '../lib/kommentare'
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, KONTAKT_EMAIL } from '../lib/emailjs'

const HASH = '#kommentar'
const LEER = { name: '', woher: '', text: '', sterne: 0, ok: false, falle: '' }

function KommentarFormular({ t, onDemo }) {
  const ref = useRef(null)
  const [offen, setOffen] = useState(() => window.location.hash === HASH)
  const [daten, setDaten] = useState(LEER)
  const [status, setStatus] = useState('idle')
  const [fehler, setFehler] = useState('')

  // Direktlink zum Teilen: .../#kommentar öffnet das Formular
  useEffect(() => {
    const springe = () => {
      if (window.location.hash !== HASH) return
      setOffen(true)
      setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400)
    }
    springe()
    window.addEventListener('hashchange', springe)
    return () => window.removeEventListener('hashchange', springe)
  }, [])

  const setze = (feld, wert) => { setDaten(d => ({ ...d, [feld]: wert })); setFehler('') }

  const schliessen = () => {
    setOffen(false)
    setFehler('')
    // Sonst öffnet derselbe Link das Formular nicht noch einmal
    if (window.location.hash === HASH) window.history.replaceState(null, '', window.location.pathname)
  }

  const senden = async (e) => {
    e.preventDefault()
    if (daten.name.trim().length < 2) return setFehler(t.errName)
    if (daten.text.trim().length < 10) return setFehler(t.errText)
    if (LINK.test(Object.values(daten).join(' '))) return setFehler(t.errLink)
    if (!daten.ok) return setFehler(t.errConsent)
    // Das versteckte Feld füllen nur Bots aus
    if (daten.falle) return setStatus('fertig')
    setStatus('sendet')
    const id = neueId()
    const kommentar = { name: daten.name.trim(), woher: daten.woher.trim(), sterne: daten.sterne, text: daten.text.trim() }
    try {
      if (DEMO) {
        onDemo(kommentar)
      } else {
        await speichereKommentar(id, kommentar)
        // Die Mail ist nur der Hinweis. Der Kommentar steht hier schon auf der Seite.
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          from_name: kommentar.name,
          from_email: KONTAKT_EMAIL,
          to_name: 'Eeraj',
          message: `NEUER KOMMENTAR\n\n${kommentar.name}${kommentar.woher ? ` (${kommentar.woher})` : ''}${kommentar.sterne ? `, ${kommentar.sterne} von 5 Sternen` : ''}:\n${kommentar.text}\n\nEr steht schon auf der Seite. Löschen kannst du ihn hier:\n${konsolenLink(id)}`,
        }, EMAILJS_PUBLIC_KEY).catch(err => console.error('EmailJS Error:', err))
      }
      setDaten(LEER)
      setStatus('fertig')
    } catch (err) {
      console.error('Kommentar nicht gespeichert:', err)
      setFehler(t.errSend)
      setStatus('idle')
    }
  }

  return (
    <div id="kommentar" ref={ref} className="kr">
      {status === 'fertig' ? <p className="kr-danke" role="status">{t.thanks}</p> : !offen ? (
        <div className="kr-einladung">
          <p>{t.invite}</p>
          <button type="button" className="kr-btn" onClick={() => setOffen(true)}>{t.open}</button>
        </div>
      ) : (
        <form onSubmit={senden} noValidate>
          <button type="button" className="kr-zu" onClick={schliessen} aria-label={t.close}>✕</button>
          <div className="kr-reihe">
            <label>{t.name}<input value={daten.name} maxLength={50} autoComplete="given-name" onChange={e => setze('name', e.target.value)} /></label>
            <label>{t.woher}<input value={daten.woher} maxLength={80} onChange={e => setze('woher', e.target.value)} /></label>
          </div>
          <input className="kr-falle" value={daten.falle} tabIndex={-1} autoComplete="off" aria-hidden="true" onChange={e => setze('falle', e.target.value)} />
          <fieldset>
            <legend>{t.stars}</legend>
            {[1, 2, 3, 4, 5].map(n => (
              <label key={n} className={n <= daten.sterne ? 'an' : ''}>
                <input type="radio" name="sterne" checked={daten.sterne === n} onChange={() => setze('sterne', n)} onClick={() => daten.sterne === n && setze('sterne', 0)} aria-label={`${n} / 5`} />★
              </label>
            ))}
          </fieldset>
          <label>{t.text}<textarea rows="5" maxLength={800} value={daten.text} onChange={e => setze('text', e.target.value)} /></label>
          <label className="kr-ok"><input type="checkbox" checked={daten.ok} onChange={e => setze('ok', e.target.checked)} />{t.consent}</label>
          {fehler && <p className="kr-fehler" role="alert">{fehler}</p>}
          <button type="submit" className="kr-btn" disabled={status === 'sendet'}>{status === 'sendet' ? t.sending : t.send}</button>
        </form>
      )}

      <style>{`
        .kr { scroll-margin-top: 96px; }
        .kr-einladung p, .kr-danke { color: var(--text-2); margin: 0 0 18px; }
        .kr-danke { color: var(--cyan); }
        .kr form { position: relative; max-width: 680px; display: grid; gap: 18px; padding: 56px 26px 26px; background: var(--bg-2); border: 1px solid var(--cyan-border); border-radius: 16px; }
        .kr-reihe { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; }
        .kr form label { display: grid; gap: 8px; color: var(--text-1); font-size: 14px; }
        .kr input:not([type=radio]):not([type=checkbox]), .kr textarea { width: 100%; padding: 12px 14px; font: 16px 'Inter', system-ui, sans-serif; color: var(--text-0); background: var(--bg-1); border: 1px solid var(--cyan-border); border-radius: 10px; }
        .kr input:focus-visible, .kr textarea:focus-visible, .kr-btn:focus-visible, .kr fieldset label:focus-within { outline: 2px solid var(--cyan); outline-offset: 2px; }
        .kr fieldset { border: 0; padding: 0; margin: 0; display: flex; gap: 4px; }
        .kr legend { color: var(--text-1); font-size: 14px; margin-bottom: 4px; }
        .kr fieldset label { display: grid; place-items: center; width: 44px; height: 44px; font-size: 28px; color: var(--text-3); cursor: pointer; position: relative; border-radius: 8px; }
        .kr fieldset label.an { color: var(--cyan); }
        .kr fieldset input { position: absolute; opacity: 0; }
        .kr form .kr-ok { display: flex; align-items: flex-start; gap: 10px; }
        .kr-ok input { width: 20px; height: 20px; flex: none; accent-color: var(--cyan); }
        .kr .kr-falle { position: absolute; left: -9999px; width: 1px; }
        .kr-zu { position: absolute; top: 8px; right: 8px; width: 44px; height: 44px; background: none; border: 0; border-radius: 10px; color: var(--text-1); font-size: 18px; cursor: pointer; }
        .kr-zu:hover { color: var(--cyan); }
        .kr-zu:focus-visible { outline: 2px solid var(--cyan); }
        .kr-fehler { color: #f87171; margin: 0; font-size: 14px; }
        .kr-btn { justify-self: start; padding: 12px 22px; border-radius: 10px; border: 0; background: var(--cyan); color: var(--bg-0); font: 600 14px 'JetBrains Mono', monospace; cursor: pointer; }
        .kr-btn:disabled { opacity: .6; cursor: default; }
      `}</style>
    </div>
  )
}

export default KommentarFormular
