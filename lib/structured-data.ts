import { profileData } from "@/data/profile";
import { profileDataFr } from "@/data/fr/profile";

/**
 * Generates Schema.org Person structured data for SEO rich snippets
 * tailored cleanly for the target English or French market.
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
      ? "Data Scientist & Ingénieur Machine Learning"
      : "Data Scientist & Machine Learning Engineer",
    description: profile.subheadline,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Paris / Biarritz",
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
        name: "Northumbria University",
        sameAs: "https://www.northumbria.ac.uk",
      },
    ],
    worksFor: {
      "@type": "Organization",
      name: "Mercor",
    },
    knowsLanguage: ["English", "French", "Hindi", "Bengali"],
    knowsAbout: [
      "Data Science",
      "Machine Learning",
      "Apache Spark",
      "Scala",
      "PySpark",
      "AWS EMR",
      "Time-Series Forecasting",
      "MLOps",
      "XGBoost",
      "LightGBM",
      "Polars",
    ],
    sameAs: [
      "https://github.com/aritra-mondal-ds",
      "https://www.linkedin.com/in/aritra-mondal-66702021",
    ],
  };
}
