import { Project } from "../store/projectsSlice";
import { useAppSelector } from "../store";
import { useT } from "../i18n/translations";

export default function ProjectCard({ project }: { project: Project }) {
  const lang = useAppSelector((s) => s.lang.current);
  const t = useT();
  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white border border-mist">
      <img src={project.image} alt={project.title[lang]} loading="lazy" className="aspect-[16/10] w-full object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold">{project.title[lang]}</h3>
        <p className="mt-2 text-ink/80 flex-1">{project.description[lang]}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded bg-mist px-2 py-0.5 text-xs font-medium">{tag}</li>
          ))}
        </ul>
        <a href={project.liveUrl} target="_blank" rel="noreferrer"
           className="mt-5 inline-block self-start rounded bg-brand px-4 py-2 font-bold text-white hover:bg-ink transition-colors">
          {t.home.visit}
        </a>
      </div>
    </article>
  );
}
