const projects = [
  {
    id: 11,
    kurz: "Hidden Word", ton: "#ffb53a", grund: "#2b1a10", fokus: "50% 40%",
    titel: "Hidden Word – Multiplayer-Wortspiel mit KI",
    titelEn: "Hidden Word – Multiplayer Word Game with AI",
    beschreibung: "Partyspiel für 2 bis 10 Leute, direkt im Browser. Einer kennt das geheime Wort und gibt Hinweise aus einem Wort. Eine KI bewertet jeden Hinweis von 0 bis 100 %, ab 80 % dürfen alle raten. Dazu ein Tageswort, ein Solo-Modus und 14 Sprachen. Idee, Design, Entwicklung und Betrieb kommen von mir.",
    beschreibungEn: "A party game for 2 to 10 people, right in the browser. One player knows the secret word and gives one-word clues. An AI rates every clue from 0 to 100%, and from 80% everyone may guess. Plus a daily word, a solo mode and 14 languages. Idea, design, development and operations are mine.",
    technologien: ["Next.js", "Supabase Realtime", "Gemini API", "TypeScript", "Groq", "Tailwind CSS", "Vercel"],
    link: "https://hiddenword.me",
    kategorie: ["Game Dev", "AI & Automation", "Full-Stack"],
    bild: "/hidden-word.jpg"
  },
  {
    id: 12,
    kurz: "Room 317", ton: "#ff5a45", grund: "#120c0c", fokus: "45% 50%",
    titel: "Room 317 – Horrorspiel",
    titelEn: "Room 317 – Horror Game",
    beschreibung: "Mitternacht, du liegst im Krankenhausbett und kannst dich nur umsehen und einen Knopf drücken. Leute kommen ans Bett, und nicht alle sind Menschen. Wer den Falschen durchlässt, überlebt die Nacht nicht. Sie dauert etwa 3 Minuten, bis 6 Uhr musst du durchhalten. Kostenlos direkt im Browser spielbar, am besten mit Kopfhörern. Achtung: Es gibt Schreckmomente und laute Geräusche.",
    beschreibungEn: "Midnight, you lie in a hospital bed, and all you can do is look around and press one button. People come to your bed, and not all of them are human. Let the wrong one pass and you won't survive the night. It takes about 3 minutes, and you have to make it to 6 AM. Free to play in the browser, best with headphones. Warning: contains jump scares and loud sounds.",
    technologien: ["JavaScript", "WebGL", "Web Audio", "Python", "Pixel Art"],
    link: "https://eeraj88.itch.io/room-317",
    kategorie: ["Game Dev"],
    bild: "/room-317.jpg"
  },
  {
    id: 8,
    kurz: "RAYLEAD", ton: "#f0c808", grund: "#15155e", fokus: "70% 50%",
    titel: "RAYLEAD Engine",
    beschreibung: "Findet Bauprojekte für den B2B-Vertrieb, bevor sie vergeben sind. Die Pipeline durchsucht 12 Quellen, bewertet jeden Treffer mit KI (HOT, WARM, COLD) und recherchiert zu den besten Leads die Ansprechpartner. Der Vertrieb sieht alles in einem Cockpit, live während der Suche.",
    beschreibungEn: "Finds construction projects for B2B sales before they are awarded. The pipeline searches 12 sources, scores every hit with AI (HOT, WARM, COLD) and researches contacts for the best leads. Sales sees everything in one cockpit, live while the search runs.",
    technologien: ["Next.js", "TypeScript", "Supabase", "Tavily API", "OpenRouter", "Tailwind CSS", "Vercel"],
    link: "https://lead-engine-beta-roan.vercel.app",
    github: "https://github.com/eeraj88/lead-engine",
    kategorie: ["AI & Automation", "Full-Stack"],
    bild: "/raylead.jpg"
  },
  {
    id: 6,
    kurz: "Voice-to-CRM", ton: "#35e0c0", grund: "#06332f", fokus: "50% 45%",
    titel: "Voice-to-CRM KI App",
    titelEn: "Voice-to-CRM AI App",
    beschreibung: "Für den Außendienst: Nach dem Termin kurz reinsprechen statt abends Berichte tippen. Die App schreibt mit, zieht Kunde, Stimmung und nächste Schritte heraus und schickt alles ans CRM.",
    beschreibungEn: "For field sales: talk for a moment after the meeting instead of typing reports at night. The app transcribes, extracts customer, sentiment and next steps, and sends everything to the CRM.",
    technologien: ["Next.js", "TypeScript", "Whisper", "Supabase", "Groq / Llama 3", "Make", "Tailwind CSS"],
    link: "https://voice-to-crm-rho.vercel.app",
    github: "https://github.com/eeraj88/voice-to-crm",
    kategorie: ["AI & Automation", "Full-Stack"],
    bild: "/voyc.jpg"
  },
  {
    id: 10,
    kurz: "Promoto", ton: "#ff8552", grund: "#17120f", fokus: "50% 50%",
    titel: "Promoto – Webinar-Promotion automatisch",
    titelEn: "Promoto – Automated Webinar Promotion",
    beschreibung: "Ein Briefing rein, ein fertiges Kampagnenpaket raus: drei Marketing-Ansätze, LinkedIn-Anzeigen, E-Mail-Serie und Grafiken. Den Ablauf steuert n8n, die Texte schreibt Claude, und alles landet sortiert in Google Drive.",
    beschreibungEn: "One briefing in, a complete campaign package out: three marketing angles, LinkedIn ads, an email series and visuals. n8n runs the workflow, Claude writes the copy, and everything lands neatly in Google Drive.",
    technologien: ["n8n", "Claude", "React", "Google Drive API", "Upstash Redis", "Vite", "Vercel"],
    link: "https://promoto-app-ar5p.vercel.app",
    kategorie: ["AI & Automation", "Marketing"],
    bild: "/promoto.jpg"
  },
  {
    id: 9,
    kurz: "Eeraj World", ton: "#4fdcf2", grund: "#0c1a2c", fokus: "50% 45%",
    titel: "Eeraj World – Portfolio als Spiel",
    titelEn: "Eeraj World – Portfolio as a Game",
    beschreibung: "Mein Portfolio als Pixel-Art-Spiel: Du läufst durch ein Raumschiff mit Kino, Cockpit, Bibliothek und einem Musikraum mit spielbarem Klavier. Alle Sprites habe ich selbst erstellt.",
    beschreibungEn: "My portfolio as a pixel art game: walk through a spaceship with a cinema, a cockpit, a library and a music room with a playable piano. I created all the sprites myself.",
    technologien: ["Phaser 3", "JavaScript", "Pixel Art", "Tone.js", "Vite", "Supabase", "Tiled"],
    link: "https://eeraj-world.vercel.app/",
    kategorie: ["Game Dev"],
    bild: "/eeraj-world.jpg"
  },
]

export default projects
