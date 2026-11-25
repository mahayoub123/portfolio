import { useT } from "../i18n/translations";

const skills = [
  "React",
  "TypeScript",
  "Redux Toolkit",
  "Tailwind CSS",
  "Node.js",
  "Express",
  " Python and Django",
  " Bootstrap",
  "React Bootstrap",
  "REST APIs",
  "Git ",
];

export default function About() {
  const t = useT();
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold">{t.about.title}</h1>
      <p className="mt-6 text-lg leading-relaxed">{t.about.p1}</p>
      <p className="mt-4 text-lg leading-relaxed">{t.about.p2}</p>
      <h2 className="mt-10 text-2xl font-bold">{t.about.skills}</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {skills.map((s) => (
          <li key={s} className="rounded-full border border-ink/30 px-4 py-1.5">
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
