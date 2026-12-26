import { profileData } from "@/data/profile";
import { profileDataFr } from "@/data/fr/profile";

/**
 * Generates Schema.org Person structured data for SEO rich snippets
 * without exposing raw mobile numbers in scraped markup.
 */
export function buildPersonJsonLd(locale: "en" | "fr") {
  const isFr = locale === "fr";
  const profile = isFr ? profileDataFr : profileData;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: isFr
      ? "https://aritra-mondal-ds.github.io/fr/"
      : "https://aritra-mondal-ds.github.io/",
    image: "https://aritra-mondal-ds.github.io/aritra-mondal.jpg",
    jobTitle: isFr
      ? "Data Scientist — IA & Data Engineering"
      : "Data Scientist — AI & Data Engineering",
    description: profile.subheadline,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: isFr
        ? "Secteur Bayonne / Biarritz"
        : "Bayonne–Biarritz Area",
      addressCountry: "FR",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Data ScienceTech Institute (DSTI)",
        sameAs: "https://www.datasciencetech.institute",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Northumbria University, Newcastle",
        sameAs: "https://www.northumbria.ac.uk",
      },
      {
        "@type": "EducationalOrganization",
        name: "MDIS, Singapore",
      },
    ],
    worksFor: {
      "@type": "Organization",
      name: "Mercor",
    },
    knowsLanguage: ["English", "French", "Spanish", "Hindi", "Bengali"],
    knowsAbout: [
      "Data Science",
      "Machine Learning",
      "Data Engineering",
      "Apache Spark",
      "PySpark",
      "Scala",
      "AWS EMR",
      "AWS S3",
      "Jenkins",
      "SQL",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "SNORT IDS",
    ],
    sameAs: [
      "https://github.com/aritra-mondal-ds",
      "https://www.linkedin.com/in/aritra-mondal-66702021",
    ],
  };
}
