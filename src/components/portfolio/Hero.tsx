import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import avatar from "@/assets/avatar-smile.png";
import { profile, stats, techMarquee } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40">
      <div className="bg-violet blob -top-24 left-[-10%] size-[26rem]" aria-hidden />
      <div className="bg-cyan blob top-24 right-[-8%] size-[22rem]" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1.15fr_0.85fr]">
        <div className="rise">
          <span className="border-border bg-background/70 text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur">
            <span className="bg-gradient-accent size-2 rounded-full" />
            Open to AI/ML roles · 2026 grad
          </span>

          <h1 className="mt-6 text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            Hi, I&apos;m {profile.name.split(" ")[0]} —<br />
            <span className="text-gradient">{profile.role}</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed md:text-lg">
            I build ML classification systems and LLM-powered products that actually ship — BERT
            pipelines, Gemini integrations, and the full-stack infrastructure around them.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            >
              View my work <ArrowUpRight className="size-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors"
            >
              <Mail className="size-4" /> Get in touch
            </a>
          </div>

          <div className="text-muted-foreground mt-8 flex flex-wrap items-center gap-5 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" /> {profile.location}
            </span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <Github className="size-4" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <Linkedin className="size-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="bg-gradient-accent shadow-glow absolute inset-6 rounded-[3rem] opacity-70 blur-2xl" aria-hidden />
          <img
            src={avatar}
            alt="3D illustrated portrait of Vrund Upadhyay"
            width={816}
            height={816}
            className="float-slow relative w-[19rem] max-w-full drop-shadow-2xl sm:w-[23rem]"
          />
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 px-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="surface-card px-5 py-6">
            <div className="text-3xl font-extrabold tracking-tight">{s.value}</div>
            <div className="text-muted-foreground mt-1 text-xs font-medium tracking-wide uppercase">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="border-border relative mt-16 overflow-hidden border-y py-5">
        <div className="marquee-track">
          {[...techMarquee, ...techMarquee].map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="text-muted-foreground px-6 text-sm font-semibold whitespace-nowrap"
            >
              {t} <span className="text-violet">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
