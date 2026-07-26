import { experience } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:py-28">
      <SectionHeading
        eyebrow="Experience"
        title="Internships & building my own thing."
        description="Shipping AI systems inside teams, and co-founding a studio that monetized them."
      />

      <div className="mt-12 space-y-4">
        {experience.map((job) => (
          <article
            key={`${job.company}-${job.role}`}
            className="border-border hover:border-violet grid gap-6 rounded-3xl border p-6 transition-colors md:grid-cols-[0.8fr_1.2fr] md:p-8"
          >
            <div>
              <span className="bg-muted text-muted-foreground inline-flex rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
                {job.kind}
              </span>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight">{job.company}</h3>
              <p className="text-gradient text-sm font-semibold">{job.role}</p>
              <p className="text-muted-foreground mt-2 text-sm">
                {job.period}
                <br />
                {job.location}
              </p>
            </div>
            <ul className="space-y-3">
              {job.points.map((p) => (
                <li key={p} className="text-muted-foreground flex gap-3 text-sm leading-relaxed">
                  <span className="bg-gradient-accent mt-2 size-1.5 shrink-0 rounded-full" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
