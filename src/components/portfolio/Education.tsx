import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:py-28">
      <SectionHeading eyebrow="Education & certifications" title="Where I learned the fundamentals." />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {education.map((item) => (
          <div key={item.title} className="surface-card p-7">
            <GraduationCap className="text-violet size-6" />
            <h3 className="mt-4 text-lg font-bold tracking-tight">{item.title}</h3>
            <p className="text-muted-foreground mt-1 text-sm font-medium">{item.org}</p>
            <p className="text-muted-foreground mt-3 text-xs font-semibold tracking-wide uppercase">
              {item.period}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
