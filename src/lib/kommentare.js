import { ref, onValue, set } from 'firebase/database'
import { database } from '../firebase'

// Ablauf: Formular -> reviews/<id> -> steht sofort im Laufband. Eeraj bekommt eine Mail.
// Ändern und löschen kann nur er selbst, in der Firebase-Konsole (Regeln: firebase-regeln.json).
export const DEMO = import.meta.env.VITE_DEMO === '1'

const BEISPIELE = ['aus dem Kurs', 'Kollege', 'Kundin', 'aus einem Projekt'].map((woher, i) => ({
  name: `Beispiel ${i + 1}`, woher, sterne: i % 2 ? 0 : 5,
  text: 'Platzhalter, nur in der Vorschau. Hier steht später ein echter Kommentar.',
}))

// Ohne Verbindung wartet Firebase endlos, darum nach 12 Sekunden abbrechen
const mitFrist = versprechen => Promise.race([
  versprechen,
  new Promise((_, nein) => setTimeout(() => nein(new Error('Zeitüberschreitung')), 12000)),
])

export const neueId = () => crypto.randomUUID()

export const LINK = /https?:|www\./i

// Kommentare mit Links (Spam an der Seite vorbei) werden nie angezeigt
const gueltig = k => k && typeof k.name === 'string' && typeof k.text === 'string'
  && !LINK.test(`${k.name} ${k.woher || ''} ${k.text}`)
  && (!k.sterne || [1, 2, 3, 4, 5].includes(k.sterne))

export function ladeKommentare(callback) {
  if (DEMO) { callback(BEISPIELE); return () => {} }
  if (!database) return () => {}
  return onValue(ref(database, 'reviews'), snap => {
    callback(Object.values(snap.val() || {}).filter(gueltig).sort((a, b) => (b.zeit || 0) - (a.zeit || 0)))
  }, err => console.error('Kommentare nicht geladen:', err))
}

export async function speichereKommentar(id, kommentar) {
  if (!database) throw new Error('Keine Datenbank')
  await mitFrist(set(ref(database, `reviews/${id}`), { ...kommentar, zeit: Date.now() }))
}

// Führt direkt zum Eintrag in der Firebase-Konsole, dort lässt er sich löschen
export const konsolenLink = id => `https://console.firebase.google.com/project/portfolio-ranking/database/portfolio-ranking-default-rtdb/data/~2Freviews~2F${id}`
