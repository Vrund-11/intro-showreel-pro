import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { education, experience, profile, projects } from "@/data/portfolio";

const title = "Vrund Upadhyay — AI/ML Engineer Portfolio";
const description =
  "AI/ML Engineer in Ahmedabad building BERT classification pipelines, Gemini LLM integrations and full-stack ML products. Projects, experience and skills.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    telephone: "+919978803941",
    address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
    sameAs: [profile.github, profile.linkedin],
    description: profile.about,
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.org })),
    worksFor: experience.map((e) => ({ "@type": "Organization", name: e.company })),
    knowsAbout: projects.map((p) => p.title),
  };

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
