import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Aritra Mondal | Data Science, IA & Data Engineering (France)",
  description:
    "Data Scientist avec 14 mois chez Amadeus (Nice) et Applied MSc en Data Science & IA à DSTI (Summa Cum Laude / First Class). Secteur Bayonne / Biarritz, France — mobile France & Europe.",
  keywords: [
    "Data Scientist France",
    "Data Science IA France",
    "Data Engineering Spark Scala",
    "Alternance Amadeus Data Science",
    "RAG français FastAPI pgvector",
    "Applied MSc DSTI",
    "Aritra Mondal",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://aritra-mondal-ds.github.io/fr/",
    title: "Aritra Mondal | Data Science, IA & Data Engineering",
    description:
      "Data Scientist (Amadeus, 14 mois) : pipelines Spark/Scala sur AWS, RAG hybride et modélisation prédictive. Secteur Bayonne / Biarritz, France.",
    siteName: "Portfolio Aritra Mondal",
    images: [
      {
        url: "/og-fr.png",
        width: 1200,
        height: 630,
        alt: "Aritra Mondal — Data Science, IA & Data Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aritra Mondal | Data Science, IA & Data Engineering",
    description:
      "Data Scientist (Amadeus) & Applied MSc DSTI (Summa Cum Laude / First Class). Disponibilité immédiate (aucun préavis).",
    images: ["/og-fr.png"],
  },
  alternates: {
    canonical: "/fr/",
    languages: {
      "en-FR": "/",
      "fr-FR": "/fr/",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FrenchHomePage() {
  const jsonLd = buildPersonJsonLd("fr");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar locale="fr" />
      <main id="main" className="flex-1">
        <Hero locale="fr" />
        <Reveal>
          <ProjectsSection locale="fr" />
        </Reveal>
        <Reveal>
          <BentoSkills locale="fr" />
        </Reveal>
        <Reveal>
          <ExperienceTimeline locale="fr" />
        </Reveal>
        <Reveal>
          <InteractiveTerminal locale="fr" />
        </Reveal>
        <Reveal>
          <ContactSection locale="fr" />
        </Reveal>
      </main>
      <Footer locale="fr" />
    </>
  );
}
