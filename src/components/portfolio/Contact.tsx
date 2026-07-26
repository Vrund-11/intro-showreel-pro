import { Github, Linkedin, Mail, Phone } from "lucide-react";
import avatar from "@/assets/avatar-big-smile.png";
import { profile } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden px-4 py-20 md:py-28">
      <div className="bg-gradient-accent relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-14 md:px-14">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-primary-foreground text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
              Let&apos;s build something intelligent together.
            </h2>
            <p className="text-primary-foreground/85 mt-4 max-w-lg text-base leading-relaxed">
              Looking for AI/ML engineering roles and collaborations. My inbox is always open.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                <Mail className="size-4" /> {profile.email}
              </a>
              <a
                href={profile.phoneHref}
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors"
              >
                <Phone className="size-4" /> {profile.phone}
              </a>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 inline-flex size-11 items-center justify-center rounded-full border transition-colors"
              >
                <Github className="size-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 inline-flex size-11 items-center justify-center rounded-full border transition-colors"
              >
                <Linkedin className="size-5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={avatar}
              alt="3D illustrated portrait of Vrund Upadhyay waving"
              loading="lazy"
              width={816}
              height={816}
              className="float-slow w-[17rem] max-w-full drop-shadow-2xl sm:w-[21rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
