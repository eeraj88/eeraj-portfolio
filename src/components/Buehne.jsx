import { useLanguage } from '../Context/LanguageContext'

const texte = {
  de: [['Über zehn Jahre', 'Vertrieb.'], ['Heute baue ich', 'mit KI.']],
  en: [['More than ten years', 'in sales.'], ['Today I build', 'with AI.']],
}

// Platz für die Partikel: Hier bilden sie erst den Namen, dann ein Gehirn (siehe Partikel/index.jsx)
export default function Buehne() {
  const { language } = useLanguage()
  return (
    <section className="buehne" data-formen="name,hirn">
      <div className="buehne-fest">
        {texte[language].map(([a, b], i) => <p key={i} data-wort={i} style={{ opacity: 0 }}>{a} <em>{b}</em></p>)}
      </div>
    </section>
  )
}
