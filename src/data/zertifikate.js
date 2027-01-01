// Badges bei „Über mich“. Neues Badge: Grafik in public/zertifikate ablegen und eine Zeile ergänzen.
// ziel: öffentliche Prüfseite, oder das Zertifikat als Bild, wenn es keine gibt (dann ansehen: true)
export const badges = [
  { name: 'Scrum Master', von: 'International Scrum Institute', grafik: '/zertifikate/scrum-master.webp', ziel: 'https://www.scrum-institute.org/badges/42205409206449' },
  { name: 'Claude 101', von: 'Kurs der Claude Academy', vonEn: 'Claude Academy course', grafik: '/zertifikate/claude-101.webp', ziel: 'https://academy.claude.com/verify/66a86b54bb274a0baeb847eb95dddb38' },
  { name: 'Fundamentals of Agents', von: 'Hugging Face Agents Course, Unit 1', grafik: '/zertifikate/huggingface-klein.webp', ziel: '/zertifikate/huggingface-agents-unit-1.webp', ansehen: true },
]

// Zertifikate ohne eigene Badge-Grafik
export const weitere = [
  { name: 'KI, Webentwicklung & UI/UX', nameEn: 'AI, Web Development & UI/UX', von: 'IHK-Zertifikat', vonEn: 'IHK certificate' },
  { name: 'Digital Marketing & E-Commerce', von: 'IHK-Zertifikat', vonEn: 'IHK certificate' },
  { name: 'Google Ads', von: 'Google' },
]
