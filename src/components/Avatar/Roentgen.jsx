import { useState, useEffect } from 'react'

const REPO = 'eeraj88/eeraj-portfolio'
// Quelltexte werden erst geladen, wenn jemand sie sehen will
const quellen = import.meta.glob('../*.jsx', { query: '?raw', import: 'default' })

const MUSTER = /(\/\/.*$|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|\b(?:import|from|export|default|const|let|function|return|if|else|await|async|new|true|false|null)\b|\b\d+\b)/g
const farbe = s => s.startsWith('//') ? '#7c8799' : /^['"]/.test(s) ? '#a3e635' : /^\d/.test(s) ? '#fbbf24' : '#22d3ee'
const faerben = zeile => zeile.split(MUSTER).map((s, i) => i % 2 ? <span key={i} style={{ color: farbe(s) }}>{s}</span> : s)

export default function Roentgen({ t, sprache, ende, beimOeffnen }) {
  const [rahmen, setRahmen] = useState(null)
  const [datei, setDatei] = useState(null)
  const [code, setCode] = useState('')
  const [commit, setCommit] = useState(null)
  const [werte] = useState(() => {
    const nav = performance.getEntriesByType('navigation')[0]
    return { ladezeit: nav ? `${(nav.domContentLoadedEventEnd / 1000).toFixed(1)} s` : '–', dateien: performance.getEntriesByType('resource').length }
  })

  useEffect(() => {
    const ziel = e => e.target.closest?.('.ava, .xr-panel') ? null : e.target.closest?.('[data-quelle]')
    const messen = el => {
      const r = el.getBoundingClientRect()
      setRahmen({ name: el.dataset.quelle, top: Math.max(r.top, 4), left: Math.max(r.left, 4), width: Math.min(r.width, window.innerWidth) - 8, height: Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 4) - 4 })
    }
    const bewegen = e => { const el = ziel(e); if (el) messen(el) }
    const klick = e => {
      const el = ziel(e)
      if (!el) return
      e.preventDefault(); e.stopPropagation()
      messen(el); setDatei(el.dataset.quelle); beimOeffnen()
    }
    const taste = e => { if (e.key === 'Escape') ende() }
    document.addEventListener('pointermove', bewegen)
    document.addEventListener('click', klick, true)
    document.addEventListener('keydown', taste)
    return () => {
      document.removeEventListener('pointermove', bewegen)
      document.removeEventListener('click', klick, true)
      document.removeEventListener('keydown', taste)
    }
  }, [ende, beimOeffnen])

  useEffect(() => {
    if (!datei) return
    let aktiv = true
    quellen[`../${datei}`]?.().then(txt => aktiv && setCode(txt))
    return () => { aktiv = false; setCode('') }
  }, [datei])

  useEffect(() => {
    fetch(`https://api.github.com/repos/${REPO}/commits?per_page=1`)
      .then(r => r.ok ? r.json() : null)
      .then(d => d?.[0] && setCommit(new Date(d[0].commit.author.date)))
      .catch(() => {})
  }, [])

  const zeilen = code ? code.split('\n') : []

  return (
    <>
      {rahmen && !datei && (
        <div className="xr-rahmen" style={{ top: rahmen.top, left: rahmen.left, width: rahmen.width, height: rahmen.height }}>
          <span>{`<${rahmen.name.replace('.jsx', '')} />`}</span>
        </div>
      )}
      <div className="xr-leiste xr-panel">
        <span>{t.werte.ladezeit} <b>{werte.ladezeit}</b></span>
        <span>{t.werte.dateien} <b>{werte.dateien}</b></span>
        {commit && <span>{t.werte.commit} <b>{commit.toLocaleDateString(sprache, { day: 'numeric', month: 'short' })}, {commit.toLocaleTimeString(sprache, { hour: '2-digit', minute: '2-digit' })}</b></span>}
        <button type="button" onClick={ende}>{t.aus}</button>
      </div>
      {datei && (
        <div className="xr-code xr-panel" role="dialog" aria-label={datei}>
          <header>
            <div><b>{datei}</b><small>{t.code}{zeilen.length > 0 && ` · ${zeilen.length} ${t.zeilen}`}</small></div>
            <a href={`https://github.com/${REPO}/blob/main/src/components/${datei}`} target="_blank" rel="noreferrer">{t.github}</a>
            <button type="button" onClick={() => setDatei(null)} aria-label={t.schliessen}>✕</button>
          </header>
          <pre>{zeilen.length ? zeilen.map((z, i) => <div key={i} style={{ '--i': Math.min(i, 40) }}><i>{i + 1}</i>{faerben(z)}</div>) : t.laden}</pre>
        </div>
      )}
    </>
  )
}
