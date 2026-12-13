// Interface text in both languages. Content (projects, experience, …) lives
// in src/data/profile.ts with `_de` fields next to the English ones.

const en = {
  // navbar / footer
  "nav.projects": "Projects",
  "nav.skills": "Skills",
  "nav.education": "Education",
  "nav.contact": "Contact",
  "nav.resume": "Resume",
  "nav.downloadResume": "Download Resume",
  "nav.menu": "Toggle menu",
  "nav.language": "Language",
  "footer.built": "Built with Next.js, Tailwind & GSAP.",

  // hero
  "hero.hey": "Hey, I'm",
  "hero.role": "a developer based in Germany & Europe",
  "hero.typedPrefix": "# i build ",
  "hero.typed": "laravel back-ends|react & next.js apps|python & rest apis|computer vision tools",
  "hero.hire": "Hire Me",
  "hero.resume": "Download Resume",
  "hero.portraitAlt": "Portrait of Pranav Malap",

  // stats
  "stats.projects": "Projects built\nand shipped",
  "stats.tech": "Technologies\nI work with",
  "stats.experience": "Year of industry\nexperience",
  "stats.languages": "Languages spoken\n(English, German)",

  // timeline
  "timeline.title": "My Timeline",
  "timeline.sub": "Where I've studied and worked. Tap an item to see the details.",
  "timeline.present": "Present",
  "timeline.work": "Work",
  "timeline.study": "Education",

  // projects
  "projects.title": "Featured Projects",
  "projects.sub": "Production websites from my internship, side projects, and what I'm building now.",
  "projects.all": "View all projects",
  "projects.pageTitle": "My Projects",
  "projects.pageSub": "Real projects built during my internship and on my own time — spanning Laravel, Next.js, the MERN stack and AI.",
  "card.inProgress": "In progress",
  "card.live": "Live",
  "card.visit": "Visit site",
  "card.source": "Source code",

  // skills
  "skills.title": "Tech Stack",
  "skills.sub": "The languages, frameworks and tools I use day to day.",
  "skills.pageTitle": "Skills & Tech Stack",
  "skills.pageSub": "Technologies I use regularly, from frontend interfaces to backend APIs and databases.",

  // education page
  "education.pageTitle": "Education",
  "education.extra": "Extracurricular",
  "education.languages": "Languages",

  // chat
  "ask.title": "Ask Me Anything",
  "ask.sub": "Chat with a small AI assistant that knows about my projects, skills and experience.",
  "chat.name": "Pranav's Assistant",
  "chat.online": "Online · usually answers instantly",
  "chat.typing": "typing…",
  "chat.greeting": "Hi! I'm Pranav's assistant. Ask me about his projects, skills, or experience.",
  "chat.placeholder": "Type your question…",
  "chat.ask": "Ask a question",
  "chat.send": "Send",
  "chat.error": "Something went wrong reaching the AI — please try again.",
  "chat.typingLabel": "Assistant is typing",
  "chat.s1": "What projects has Pranav built?",
  "chat.s2": "What technologies does he know?",
  "chat.s3": "Why should I hire him?",

  // contact
  "contact.title": "Get In Touch",
  "contact.sub": "Feel free to reach out by email or connect with me on LinkedIn.",
  "contact.email": "Email Me",
  "contact.pageSub": "Open to Working Student roles, internships, and junior developer positions in Germany and Europe. Feel free to reach out.",
  "contact.name": "Name",
  "contact.emailLabel": "Email",
  "contact.message": "Message",
  "contact.send": "Send Message",
  "contact.subject": "Portfolio inquiry from",

  // page intros (lines separated by |)
  "intro.projects": "PROJECTS|THAT MAKE ME|BLUSH",
  "intro.skills": "A Toolkit|Built Through Real Projects|Here's What I Bring",
  "intro.education": "Learning Never Stops,|It Just Graduates.|Here's Where It Began.",
  "intro.contact": "Let's Talk|I'd Love to Hear From You",
  "intro.services": "You've got ideas,|I've got the skills.|Let's make it happen.",
};

export type UIKey = keyof typeof en;

const de: Record<UIKey, string> = {
  "nav.projects": "Projekte",
  "nav.skills": "Skills",
  "nav.education": "Ausbildung",
  "nav.contact": "Kontakt",
  "nav.resume": "Lebenslauf",
  "nav.downloadResume": "Lebenslauf herunterladen",
  "nav.menu": "Menü öffnen",
  "nav.language": "Sprache",
  "footer.built": "Erstellt mit Next.js, Tailwind & GSAP.",

  "hero.hey": "Hey, ich bin",
  "hero.role": "Entwickler aus Deutschland & Europa",
  "hero.typedPrefix": "# ich entwickle ",
  "hero.typed": "laravel-backends|react- & next.js-apps|python & rest-apis|computer-vision-tools",
  "hero.hire": "Jetzt anfragen",
  "hero.resume": "Lebenslauf herunterladen",
  "hero.portraitAlt": "Porträt von Pranav Malap",

  "stats.projects": "Projekte entwickelt\nund veröffentlicht",
  "stats.tech": "Technologien,\nmit denen ich arbeite",
  "stats.experience": "Jahr\nBerufserfahrung",
  "stats.languages": "Sprachen\n(Englisch, Deutsch)",

  "timeline.title": "Mein Werdegang",
  "timeline.sub": "Wo ich studiert und gearbeitet habe. Tippen Sie auf einen Eintrag für Details.",
  "timeline.present": "Heute",
  "timeline.work": "Beruf",
  "timeline.study": "Ausbildung",

  "projects.title": "Ausgewählte Projekte",
  "projects.sub": "Produktive Websites aus meinem Praktikum, eigene Projekte und woran ich gerade arbeite.",
  "projects.all": "Alle Projekte ansehen",
  "projects.pageTitle": "Meine Projekte",
  "projects.pageSub": "Echte Projekte aus meinem Praktikum und meiner Freizeit — mit Laravel, Next.js, dem MERN-Stack und KI.",
  "card.inProgress": "In Arbeit",
  "card.live": "Live",
  "card.visit": "Website besuchen",
  "card.source": "Quellcode",

  "skills.title": "Tech-Stack",
  "skills.sub": "Die Sprachen, Frameworks und Tools, die ich täglich nutze.",
  "skills.pageTitle": "Skills & Tech-Stack",
  "skills.pageSub": "Technologien, die ich regelmäßig einsetze — von Frontend-Oberflächen bis zu Backend-APIs und Datenbanken.",

  "education.pageTitle": "Ausbildung",
  "education.extra": "Engagement",
  "education.languages": "Sprachen",

  "ask.title": "Fragen Sie mich etwas",
  "ask.sub": "Chatten Sie mit einem kleinen KI-Assistenten, der meine Projekte, Skills und Erfahrung kennt.",
  "chat.name": "Pranavs Assistent",
  "chat.online": "Online · antwortet meist sofort",
  "chat.typing": "schreibt…",
  "chat.greeting": "Hallo! Ich bin Pranavs Assistent. Fragen Sie mich nach seinen Projekten, Skills oder seiner Erfahrung.",
  "chat.placeholder": "Ihre Frage eingeben…",
  "chat.ask": "Eine Frage stellen",
  "chat.send": "Senden",
  "chat.error": "Die KI ist gerade nicht erreichbar — bitte versuchen Sie es erneut.",
  "chat.typingLabel": "Der Assistent schreibt",
  "chat.s1": "Welche Projekte hat Pranav gebaut?",
  "chat.s2": "Welche Technologien kennt er?",
  "chat.s3": "Warum sollte ich ihn einstellen?",

  "contact.title": "Kontakt",
  "contact.sub": "Schreiben Sie mir gerne eine E-Mail oder vernetzen Sie sich mit mir auf LinkedIn.",
  "contact.email": "E-Mail schreiben",
  "contact.pageSub": "Offen für Werkstudentenstellen, Praktika und Junior-Entwicklerpositionen in Deutschland und Europa. Melden Sie sich gerne.",
  "contact.name": "Name",
  "contact.emailLabel": "E-Mail",
  "contact.message": "Nachricht",
  "contact.send": "Nachricht senden",
  "contact.subject": "Portfolio-Anfrage von",

  "intro.projects": "PROJEKTE,|AUF DIE ICH|STOLZ BIN",
  "intro.skills": "Ein Werkzeugkasten,|aufgebaut in echten Projekten.|Das bringe ich mit.",
  "intro.education": "Lernen hört nie auf,|es macht nur Abschlüsse.|Hier hat alles begonnen.",
  "intro.contact": "Lassen Sie uns sprechen|Ich freue mich auf Ihre Nachricht",
  "intro.services": "Sie haben Ideen,|ich habe die Skills.|Lassen Sie sie uns umsetzen.",
};

export const ui = { en, de };
