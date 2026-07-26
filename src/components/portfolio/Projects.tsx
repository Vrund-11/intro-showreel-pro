import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="bg-surface scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Projects"
          title="Things I designed, trained and deployed."
          description="Hybrid ML classifiers, multi-tenant SaaS platforms and voice-AI products — all in production."
        />

        <div className="mt-12 space-y-6">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="bg-background border-border overflow-hidden rounded-[2rem] border md:grid md:grid-cols-2"
            >
              <div className={`relative ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={project.image}
                  alt={`${project.title} project cover`}
                  loading="lazy"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 md:p-10">
                <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wide uppercase">
                  <span className="text-violet">{project.category}</span>
                  <span>·</span>
                  <span>{project.period}</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight md:text-3xl">
                  {project.title}
                </h3>

                <ul className="mt-5 space-y-3">
                  {project.points.map((p) => (
                    <li key={p} className="text-muted-foreground flex gap-3 text-sm leading-relaxed">
                      <span className="bg-gradient-accent mt-2 size-1.5 shrink-0 rounded-full" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs font-medium"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  {project.urls.github && (
                    <a
                      href={project.urls.github}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                    >
                      <Github className="size-4" /> Source
                    </a>
                  )}
                  {project.urls.demo && (
                    <a
                      href={project.urls.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
                    >
                      <ExternalLink className="size-4" /> Live demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
