import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store";
import { fetchProjects } from "../store/projectsSlice";
import { useT } from "../i18n/translations";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const t = useT();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((s) => s.projects);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProjects());
  }, [status, dispatch]);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12 md:pt-28">
        <h1 className="max-w-3xl text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight">
          {t.home.title}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/75">{t.home.subtitle}</p>
        <a href="#work" className="mt-8 inline-block rounded bg-ink px-6 py-3 font-bold text-paper hover:bg-brand transition-colors">
          {t.home.cta}
        </a>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-4 py-12 scroll-mt-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">{t.home.work}</h2>
        {status === "loading" && <p>{t.home.loading}</p>}
        {status === "error" && <p role="alert">{t.home.error}</p>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>
    </>
  );
}
