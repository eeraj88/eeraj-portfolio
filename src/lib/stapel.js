// Der Kartenstapel der Projekte: Wo auf der Seite liegt Karte i?
export const ruhig = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const flach = () => ruhig() || window.matchMedia('(max-height: 559px)').matches

export function masse() {
  const stapel = document.querySelector('[data-stapel]')
  const plaetze = stapel ? [...stapel.children].filter(k => k.classList.contains('platz')) : []
  if (!plaetze.length) return null
  const oben = parseFloat(getComputedStyle(plaetze[0]).top) || 0
  const hoehe = plaetze[0].offsetHeight
  const schritt = hoehe + (parseFloat(getComputedStyle(plaetze[1] || plaetze[0]).marginTop) || 0)
  return { stapel, plaetze, schritt, start: stapel.getBoundingClientRect().top + window.scrollY - oben }
}

export function zuKarte(i) {
  const m = masse()
  if (!m || !m.plaetze[i]) return
  const y = flach() ? m.plaetze[i].getBoundingClientRect().top + window.scrollY - 90 : m.start + i * m.schritt + 2
  window.scrollTo({ top: y, behavior: ruhig() ? 'instant' : 'smooth' })
}
