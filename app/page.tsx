import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { BentoSkills } from "@/components/bento-skills";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { InteractiveTerminal } from "@/components/interactive-terminal";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { buildPersonJsonLd } from "@/lib/structured-data";

export default function Home() {
  const jsonLd = buildPersonJsonLd("en");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar locale="en" />
      <main id="main" className="flex-1">
        <Hero locale="en" />
        <Reveal>
          <ProjectsSection locale="en" />
        </Reveal>
        <Reveal>
          <BentoSkills locale="en" />
        </Reveal>
        <Reveal>
          <ExperienceTimeline locale="en" />
        </Reveal>
        <Reveal>
          <InteractiveTerminal locale="en" />
        </Reveal>
        <Reveal>
          <ContactSection locale="en" />
        </Reveal>
      </main>
      <Footer locale="en" />
    </>
  );
}
