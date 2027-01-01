const mail = 'eeraj.jn@googlemail.com'

export const texte = {
  de: {
    oeffnen: 'Pixel-Eeraj ansprechen', schliessen: 'Schließen', zurueck: 'Zurück', weiter: 'Weiter', ende: 'Beenden',
    lock: ['Psst, ich kenne Eeraj ziemlich gut.', 'Frag mich was.'],
    start: 'Hey, ich bin Eeraj in klein. Frag mich alles über den großen.',
    info: [['aktuell', 'Aktuell', 'Dozent für KI und Automatisierung, offen für eine neue feste Stelle.'], ['suche', 'Ich suche', 'Customer Success, Account Management, KI-Beratung, Projekte mit Scrum oder B2B-Vertrieb.']],
    kacheln: [['werdegang', 'Mein Weg'], ['koennen', 'Was ich kann'], ['musik', 'Musik'], ['tattoo', 'Tattoos & Zeichnen'], ['anime', 'Anime & Manga'], ['katzen', 'Meine 3 Katzen']],
    knoepfe: { tour: 'Rundgang', profil: 'Kurzprofil', cv: 'Lebenslauf', kontakt: 'Kontakt', code: 'Röntgenblick' },
    platzhalter: 'Frag mich was ...', senden: 'Senden', denkt: 'Moment, ich überlege ...',
    hinweis: 'Antwort von einer KI, kann Fehler enthalten.',
    unbekannt: 'Da bin ich überfragt, und raten will ich nicht. Frag am besten den großen Eeraj.',
    zuoft: 'Du willst es aber wissen. Gib mir ein paar Minuten Pause, oder schreib dem großen Eeraj.',
    stimmeAn: 'Stimme an', stimmeAus: 'Stimme aus',
    tour: [
      ['[data-quelle="About.jsx"] .about-body', 'Über zehn Jahre B2B-Vertrieb, viel davon im Motorsport. Heute baue ich die Lösungen selbst, die mir damals gefehlt haben.'],
      ['[data-projekt="6"]', 'Das hier hätte ich im Außendienst gebraucht: nach dem Termin kurz reinsprechen, und der Bericht landet im CRM.'],
      ['[data-projekt="8"]', 'RAYLEAD sucht Bauprojekte, bevor sie vergeben sind. Eine KI sortiert vor, welcher Lead sich lohnt.'],
      ['[data-projekt="11"]', 'Hidden Word läuft live in 14 Sprachen. Idee, Design, Code und Betrieb sind von mir.'],
      ['[data-quelle="Testimonials.jsx"]', 'Glaub nicht nur mir. Hier schreiben Leute, die mich kennen.'],
      ['[data-quelle="Contact.jsx"]', 'Das war’s. Schreib mir hier, die Nachricht landet direkt in meinem Postfach.'],
    ],
    profil: `Eeraj Jan, Schnittstelle zwischen Vertrieb und KI

- Über 10 Jahre B2B-Vertrieb, international, auch im Außendienst, mit erklärungsbedürftigen Produkten
- Aktuell Dozent für KI-Automatisierung
- Baut selbst: Voice-to-CRM (Besuchsberichte per Sprache), RAYLEAD (automatische Leadsuche), Hidden Word (Multiplayer-Spiel mit KI, 14 Sprachen)
- Technik: n8n, Claude, Next.js, TypeScript, Supabase

Portfolio: https://eeraj-portfolio.vercel.app
Kontakt: ${mail}`,
    kopieren: 'Text kopieren', kopiert: 'Kopiert!', cv: 'Lebenslauf öffnen',
    roentgenHilfe: 'Röntgenblick ist an. Klick auf einen Bereich, dann zeige ich dir den Code dahinter.',
    aus: 'Röntgenblick aus', zeilen: 'Zeilen', github: 'Auf GitHub öffnen', laden: 'Lade ...', code: 'Echter Quellcode dieses Bereichs',
    werte: { ladezeit: 'Ladezeit', dateien: 'Dateien', commit: 'Letzte Änderung' },
  },
  en: {
    oeffnen: 'Talk to pixel Eeraj', schliessen: 'Close', zurueck: 'Back', weiter: 'Next', ende: 'Stop',
    lock: ['Psst, I know Eeraj pretty well.', 'Ask me something.'],
    start: 'Hey, I’m Eeraj, just smaller. Ask me anything about the big one.',
    info: [['aktuell', 'Right now', 'Teaching AI and automation, open to a new permanent role.'], ['suche', 'Looking for', 'Customer success, account management, AI consulting, Scrum projects or B2B sales.']],
    kacheln: [['werdegang', 'My path'], ['koennen', 'What I can do'], ['musik', 'Music'], ['tattoo', 'Tattoos & drawing'], ['anime', 'Anime & manga'], ['katzen', 'My 3 cats']],
    knoepfe: { tour: 'Tour', profil: 'Short profile', cv: 'CV', kontakt: 'Contact', code: 'X-ray view' },
    platzhalter: 'Ask me something ...', senden: 'Send', denkt: 'Let me think ...',
    hinweis: 'Answered by an AI, may contain mistakes.',
    unbekannt: 'You got me there, and I don’t want to guess. Better ask the big Eeraj.',
    zuoft: 'You really want to know. Give me a few minutes, or write to the big Eeraj.',
    stimmeAn: 'Voice on', stimmeAus: 'Voice off',
    tour: [
      ['[data-quelle="About.jsx"] .about-body', 'More than ten years in B2B sales, much of it in motorsport. Today I build the tools I was missing back then.'],
      ['[data-projekt="6"]', 'I would have needed this in field sales: talk for a moment after the meeting, and the report lands in the CRM.'],
      ['[data-projekt="8"]', 'RAYLEAD finds construction projects before they are awarded. An AI sorts out which leads are worth it.'],
      ['[data-projekt="11"]', 'Hidden Word is live in 14 languages. Idea, design, code and operations are mine.'],
      ['[data-quelle="Testimonials.jsx"]', 'Don’t just take my word for it. These people know me.'],
      ['[data-quelle="Contact.jsx"]', 'That’s it. Write to me here, it goes straight to my inbox.'],
    ],
    profil: `Eeraj Jan, where sales meets AI

- 10+ years in B2B sales, international, also in the field, with products that need explaining
- Currently teaching AI automation
- Builds his own tools: Voice-to-CRM (spoken visit reports), RAYLEAD (automated lead search), Hidden Word (multiplayer game with AI, 14 languages)
- Tech: n8n, Claude, Next.js, TypeScript, Supabase

Portfolio: https://eeraj-portfolio.vercel.app
Contact: ${mail}`,
    kopieren: 'Copy text', kopiert: 'Copied!', cv: 'Open CV',
    roentgenHilfe: 'X-ray view is on. Click any section and I’ll show you the code behind it.',
    aus: 'Turn X-ray off', zeilen: 'lines', github: 'Open on GitHub', laden: 'Loading ...', code: 'The real source of this section',
    werte: { ladezeit: 'Load time', dateien: 'Files', commit: 'Last change' },
  },
}
