// Central content source for the portfolio — edit this file to update
// the site copy, projects, experience, and education in one place.
// Fields ending in `_de` hold the German version shown when the site is in
// German (the default); the plain field is the English version.
// The English data also powers the "Ask AI about Pranav" chatbot's
// knowledge base (see src/app/api/chat/route.ts).

export interface SkillCategory {
  category: string;
  category_de?: string;
  items: string[];
}

export interface Project {
  title: string;
  title_de?: string;
  description: string;
  description_de?: string;
  stack: string[];
  stack_de?: string[];
  link?: string;
  github?: string;
  featured?: boolean;
  ongoing?: boolean;
}

export interface Experience {
  role: string;
  role_de?: string;
  company: string;
  location: string;
  location_de?: string;
  period: string;
  period_de?: string;
  bullets: string[];
  bullets_de?: string[];
}

export interface EducationItem {
  degree: string;
  degree_de?: string;
  institution: string;
  institution_de?: string;
  period: string;
  period_de?: string;
}

export interface Activity {
  role: string;
  role_de?: string;
  org: string;
  bullets: string[];
  bullets_de?: string[];
}

export interface Language {
  name: string;
  name_de?: string;
  level: string;
  level_de?: string;
}

export const profile = {
  name: "Pranav Malap",
  role: " Developer / AI Enthusiast",
  tagline:
    "Building impactful software through innovation, clean code, and continuous learning.",
  tagline_de:
    "Wirkungsvolle Software durch Innovation, sauberen Code und kontinuierliches Lernen.",
  location: "Germany & Europe",
  location_de: "Deutschland & Europa",
  email: "pranavmalap.de@gmail.com",
  phone: "+49 15510669453",

  github: "https://github.com/pranavmalap",
  linkedin: "https://linkedin.com/in/pranavmalap",
  resumeUrl: "/resume/Pranav_Malap_Lebenslauf.pdf",
  about:
    "I'm a software developer currently pursuing an M.Sc. in Web Engineering in Germany. With experience developing real-world business applications, I enjoy building clean, scalable, and user-focused software while continuously learning and embracing new technologies to solve meaningful problems.",
  about_de:
    "Ich bin Softwareentwickler und studiere derzeit Web Engineering (M.Sc.) in Deutschland. Mit Erfahrung in der Entwicklung realer Geschäftsanwendungen baue ich gerne saubere, skalierbare und nutzerorientierte Software — und lerne dabei ständig neue Technologien, um sinnvolle Probleme zu lösen.",
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    category_de: "Programmiersprachen",
    items: ["JavaScript", "TypeScript", "Python", "PHP", "Java", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "GSAP",
      "Redux",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Laravel", "CodeIgniter", "REST APIs"],
  },
  {
    category: "Databases & Tools",
    category_de: "Datenbanken & Tools",
    items: ["MySQL", "MongoDB", "Git", "GitHub", "VS Code"],
  },
];

export const experience: Experience[] = [
  {
    role: "Developer Intern",
    role_de: "Praktikant Softwareentwicklung",
    company: "Ace 360 Degree",
    location: "Mumbai, India",
    location_de: "Mumbai, Indien",
    period: "Dec 2024 – Aug 2025",
    period_de: "Dez. 2024 – Aug. 2025",
    bullets: [
      "Revived a legacy CRM system by resolving long-standing issues and shipping new features on CodeIgniter 3",
      "Improved UI/UX and added new functionality to streamline the sales workflow",
      "Built responsive interfaces with HTML, CSS, Bootstrap, Tailwind CSS, and JavaScript",
      "Also worked with Python alongside the web stack",
    ],
    bullets_de: [
      "Ein veraltetes CRM-System wiederbelebt: langjährige Fehler behoben und neue Features mit CodeIgniter 3 umgesetzt",
      "UI/UX verbessert und neue Funktionen ergänzt, um den Vertriebsprozess zu vereinfachen",
      "Responsive Oberflächen mit HTML, CSS, Bootstrap, Tailwind CSS und JavaScript entwickelt",
      "Zusätzlich mit Python gearbeitet, ergänzend zum Web-Stack",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Iris Mind — Computer Vision Eye Tracker",
    title_de: "Iris Mind — Eye-Tracker mit Computer Vision",
    description:
      "Ongoing computer vision project: an eye tracker that follows iris and pupil movement to reveal which line of text a reader focuses on most, and how they react while reading.",
    description_de:
      "Laufendes Computer-Vision-Projekt: ein Eye-Tracker, der Iris- und Pupillenbewegungen verfolgt, um zu zeigen, auf welche Textzeile sich Lesende am meisten konzentrieren und wie sie beim Lesen reagieren.",
    stack: ["Computer Vision", "Eye Tracking", "Iris & Pupil Detection"],
    stack_de: ["Computer Vision", "Eye-Tracking", "Iris- & Pupillenerkennung"],
    github: "https://github.com/pranavmalap/irismind",
    featured: true,
    ongoing: true,
  },
  {
    title: "Multi-Agent Self-Learning Platform",
    title_de: "Selbstlernende Multi-Agenten-Plattform",
    description:
      "Ongoing project: a platform where multiple AI agents work together and keep learning from their own results.",
    description_de:
      "Laufendes Projekt: eine Plattform, auf der mehrere KI-Agenten zusammenarbeiten und kontinuierlich aus ihren eigenen Ergebnissen lernen.",
    stack: ["AI Agents", "Multi-Agent Systems", "Self-Learning"],
    stack_de: ["KI-Agenten", "Multi-Agenten-Systeme", "Selbstlernend"],
    featured: true,
    ongoing: true,
  },
  {
    title: "Innosteelix — Company Website",
    title_de: "Innosteelix — Unternehmenswebsite",
    description:
      "Production company website built during the internship to showcase services and project portfolio. Built the backend architecture with Laravel MVC and implemented dynamic content management; improved performance, maintainability, and UX with Tailwind CSS.",
    description_de:
      "Produktive Unternehmenswebsite, im Praktikum entwickelt, um Leistungen und Projektportfolio zu präsentieren. Backend-Architektur mit Laravel MVC aufgebaut und dynamisches Content-Management umgesetzt; Performance, Wartbarkeit und UX mit Tailwind CSS verbessert.",
    stack: ["Laravel", "MVC", "Tailwind CSS"],
    link: "https://innosteelix.com",
    featured: true,
  },
  {
    title: "Kuwalsan Architects — Company Website",
    title_de: "Kuwalsan Architects — Unternehmenswebsite",
    description:
      "Ongoing maintenance of a company website, shipping content and functional updates on demand. Fixed bugs and adapted existing components to keep performance and content current; maintained UI/UX with Tailwind CSS and global state with Redux.",
    description_de:
      "Laufende Betreuung einer Unternehmenswebsite mit inhaltlichen und funktionalen Updates nach Bedarf. Fehler behoben und bestehende Komponenten angepasst, um Performance und Inhalte aktuell zu halten; UI/UX mit Tailwind CSS und globalen State mit Redux gepflegt.",
    stack: ["Next.js", "Node.js", "MySQL", "Redux", "Tailwind CSS"],
    link: "https://kuwalsanamarchitekts.com",
    featured: true,
  },
  {
    title: "Foodie Connect",
    description:
      "Full-stack recipe-sharing platform with authentication, likes, and comments. Built REST APIs and handled dynamic data with MongoDB and Express.js.",
    description_de:
      "Full-Stack-Plattform zum Teilen von Rezepten mit Authentifizierung, Likes und Kommentaren. REST-APIs entwickelt und dynamische Daten mit MongoDB und Express.js verarbeitet.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com/pranavmalap/foodieconnect",
    featured: true,
  },
];

export const education: EducationItem[] = [
  {
    degree: "M.Sc. Web Engineering",
    institution: "Technical University, Germany",
    institution_de: "Technische Universität, Deutschland",
    period: "Since 2025 — currently in 2nd semester (SoSe 2026)",
    period_de: "Seit 2025 — aktuell im 2. Semester (SoSe 2026)",
  },
  {
    degree: "B.Sc. Information Technology",
    degree_de: "B.Sc. Informationstechnologie",
    institution: "University of Mumbai",
    institution_de: "Universität Mumbai",
    period: "2021 – 2024",
  },
  {
    degree: "Java Full Stack Development",
    degree_de: "Java-Full-Stack-Entwicklung",
    institution: "DVOC Institute",
    period: "2023 – 2024",
  },
];

export const activities: Activity[] = [
  {
    role: "Director of Digital Communications",
    role_de: "Leitung Digitale Kommunikation",
    org: "Rotaract Club of Hinduja College",
    bullets: [
      "Led digital initiatives, including website management and event promotion",
      "Organized and hosted events to boost community engagement",
    ],
    bullets_de: [
      "Digitale Initiativen geleitet, darunter Website-Verwaltung und Event-Promotion",
      "Events organisiert und moderiert, um das Engagement in der Community zu stärken",
    ],
  },
];

export const languages: Language[] = [
  { name: "English", name_de: "Englisch", level: "B2" },
  { name: "German", name_de: "Deutsch", level: "B1 (still learning)", level_de: "B1 (lerne weiter)" },
];
