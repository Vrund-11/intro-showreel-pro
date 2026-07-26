import { profile } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <SectionHeading
          eyebrow="About me"
          title="Turning models into products people use."
        />
        <div>
          <p className="text-lg leading-relaxed md:text-xl">{profile.about}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { k: "Focus", v: "ML classification & LLM systems" },
              { k: "Degree", v: "B.Tech AI & ML, 2026" },
              { k: "Based in", v: profile.location },
              { k: "Languages in NLP", v: "English · Hindi · Gujarati" },
            ].map((row) => (
              <div key={row.k} className="border-border border-t pt-4">
                <dt className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {row.k}
                </dt>
                <dd className="mt-1 text-sm font-semibold">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
