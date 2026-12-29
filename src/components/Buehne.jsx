import { useLanguage } from '../Context/LanguageContext'

const texte = {
  de: [['Über zehn Jahre', 'Vertrieb.'], ['Heute baue ich', 'mit KI.'], ['Und ich bringe es', 'anderen bei.']],
  en: [['More than ten years', 'in sales.'], ['Today I build', 'with AI.'], ['And I teach', 'others how.']],
}

// Platz für die Partikel: Hier bilden sie den Namen, fliegen zum Avatar und bauen von dort ein Gehirn und ein Netz (siehe Partikel/index.jsx)
export default function Buehne() {
  const { language } = useLanguage()
  return (
    <section className="buehne" data-formen="name,bot,hirn,netz">
      <div className="buehne-fest">
        {texte[language].map(([a, b], i) => <p key={i} data-wort={i} style={{ opacity: 0 }}>{a} <em>{b}</em></p>)}
      </div>
    </section>
  )
}
