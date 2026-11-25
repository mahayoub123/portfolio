import { useAppSelector } from "../store";

const en = {
  brand: "Mahmoud Ayoub",
  nav: { home: "Home", about: "About", contact: "Contact" },
  home: {
    title: "I build fast, clear web apps.",
    subtitle:
      "Full-stack developer working with React, TypeScript and Node.js ,Python and Django.",
    cta: "See my work",
    work: "Selected work",
    visit: "Visit live site",
    loading: "Loading projects…",
    error: "Projects could not be loaded. Please try again later.",
  },
  about: {
    title: "About me",
    p1: "I'm a full-stack developer who enjoys turning complicated ideas into simple, reliable products.",
    p2: "I work with React, Redux, TypeScript, Tailwind CSS, Node.js and Express,Python und Django and I care about accessible, responsive interfaces.",
    skills: "Skills",
  },
  contact: {
    title: "Contact",
    intro: "Have a project or a question? Send me a message.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    ok: "Message sent. Thank you!",
    fail: "Something went wrong. Please check your input and try again.",
  },
  footer: "All rights reserved.",
};

const de: typeof en = {
  brand: "Mahmoud Ayoub",
  nav: { home: "Start", about: "Über mich", contact: "Kontakt" },
  home: {
    title: "Ich baue schnelle, klare Web-Apps.",
    subtitle:
      "Full-Stack-Entwickler mit React, TypeScript und Node.js.Python und Django.",
    cta: "Meine Arbeiten ansehen",
    work: "Ausgewählte Projekte",
    visit: "Live-Seite besuchen",
    loading: "Projekte werden geladen…",
    error:
      "Projekte konnten nicht geladen werden. Bitte später erneut versuchen.",
  },
  about: {
    title: "Über mich",
    p1: "Ich bin Full-Stack-Entwickler und verwandle komplizierte Ideen in einfache, zuverlässige Produkte.",
    p2: "Ich arbeite mit React, Redux, TypeScript, Tailwind CSS, Node.js und Express ,Python und Django und lege Wert auf barrierefreie, responsive Oberflächen.",
    skills: "Fähigkeiten",
  },
  contact: {
    title: "Kontakt",
    intro: "Du hast ein Projekt oder eine Frage? Schreib mir.",
    name: "Name",
    email: "E-Mail",
    message: "Nachricht",
    send: "Nachricht senden",
    sending: "Wird gesendet…",
    ok: "Nachricht gesendet. Vielen Dank!",
    fail: "Etwas ist schiefgelaufen. Bitte Eingaben prüfen und erneut versuchen.",
  },
  footer: "Alle Rechte vorbehalten.",
};

export const translations = { en, de };
export const useT = () => translations[useAppSelector((s) => s.lang.current)];
