import { useLanguage } from '../Context/LanguageContext'

const stationen = {
  de: [
    ['Vertrieb.', 'Über zehn Jahre im B2B.'],
    ['Kundenbetreuung.', 'Rund zehn Key Accounts, von der Anfrage bis zur Vertragsverhandlung.'],
    ['Agiles Arbeiten.', 'Zertifizierter Scrum Master.'],
    ['KI und Automatisierung.', 'Workflows und Apps, selbst gebaut und unterrichtet.'],
  ],
  en: [
    ['Sales.', 'More than ten years in B2B.'],
    ['Customer care.', 'Around ten key accounts, from first enquiry to contract negotiation.'],
    ['Agile work.', 'Certified Scrum Master.'],
    ['AI and automation.', 'Workflows and apps, built and taught by me.'],
  ],
}

// Platz für die Partikel: Hier bilden sie den Namen, fliegen zum Avatar und bauen von dort zu jeder Station eine Form (siehe Partikel/index.jsx)
export default function Buehne() {
  const { language } = useLanguage()
  return (
    <section className="buehne" data-formen="name,bot,netz,kreis,hirn">
      <div className="buehne-fest">
        {stationen[language].map(([a, b], i) => <p key={i} data-wort={i} style={{ opacity: 0 }}><em>{a}</em><small>{b}</small></p>)}
      </div>
    </section>
  )
}
