export const CV_ASSET_VERSION = "20261209";

export type CvTrackId =
  | "flagship"
  | "data-science-ai"
  | "data-engineering"
  | "data-analytics"
  | "cybersecurity";

export type CvEdition = "fr" | "en-france" | "en-global";

export interface CvTrackMeta {
  id: CvTrackId;
  labelEn: string;
  labelFr: string;
  shortEn: string;
  shortFr: string;
  roleHintEn: string;
  roleHintFr: string;
  files: Record<CvEdition, { path: string; filename: string }>;
}

export const CV_TRACKS: CvTrackMeta[] = [
  {
    id: "flagship",
    labelEn: "General Profile (Flagship)",
    labelFr: "Profil Général (Principal)",
    shortEn: "General DS",
    shortFr: "Général DS",
    roleHintEn: "Flagship Data Scientist & ML Distributed Systems CV",
    roleHintFr: "CV principal Data Scientist & Architectures Distribuées",
    files: {
      fr: { path: "/cv-fr.pdf", filename: "Aritra_MONDAL_Data_Scientist_CV_FR.pdf" },
      "en-france": { path: "/cv.pdf", filename: "Aritra_MONDAL_Data_Scientist_CV_EN.pdf" },
      "en-global": { path: "/cv.pdf", filename: "Aritra_MONDAL_Data_Scientist_CV_EN.pdf" },
    },
  },
  {
    id: "data-science-ai",
    labelEn: "Data Science & AI",
    labelFr: "Data Science & IA",
    shortEn: "DS & AI",
    shortFr: "DS & IA",
    roleHintEn: "Predictive ML, GenAI / RAG, Agentic Workflows, Time-Series",
    roleHintFr: "ML Prédictif, GenAI / RAG, Systèmes Agentiques, Séries Temporelles",
    files: {
      fr: {
        path: "/tracks/Aritra_MONDAL_Data_Scientist_AI_FR.pdf",
        filename: "Aritra_MONDAL_Data_Scientist_AI_FR.pdf",
      },
      "en-france": {
        path: "/tracks/Aritra_MONDAL_Data_Scientist_AI_EN_France.pdf",
        filename: "Aritra_MONDAL_Data_Scientist_AI_EN_France.pdf",
      },
      "en-global": {
        path: "/tracks/Aritra_MONDAL_Data_Scientist_AI_EN_Global_ATS.pdf",
        filename: "Aritra_MONDAL_Data_Scientist_AI_EN_Global_ATS.pdf",
      },
    },
  },
  {
    id: "data-engineering",
    labelEn: "Data Engineering",
    labelFr: "Data Engineering",
    shortEn: "Data Eng",
    shortFr: "Data Eng",
    roleHintEn: "Spark, Scala, AWS EMR, S3 Parquet Lakes, CI/CD, pgvector",
    roleHintFr: "Spark, Scala, AWS EMR, Data Lakes S3 Parquet, CI/CD, pgvector",
    files: {
      fr: {
        path: "/tracks/Aritra_MONDAL_Data_Engineer_FR.pdf",
        filename: "Aritra_MONDAL_Data_Engineer_FR.pdf",
      },
      "en-france": {
        path: "/tracks/Aritra_MONDAL_Data_Engineer_EN_France.pdf",
        filename: "Aritra_MONDAL_Data_Engineer_EN_France.pdf",
      },
      "en-global": {
        path: "/tracks/Aritra_MONDAL_Data_Engineer_EN_Global_ATS.pdf",
        filename: "Aritra_MONDAL_Data_Engineer_EN_Global_ATS.pdf",
      },
    },
  },
  {
    id: "data-analytics",
    labelEn: "Data Analytics",
    labelFr: "Data Analytics",
    shortEn: "Analytics",
    shortFr: "Analytics",
    roleHintEn: "SQL, Python/R, KPIs, Forecasting, Statistical Modeling",
    roleHintFr: "SQL, Python/R, KPIs, Prévision, Modélisation Statistique",
    files: {
      fr: {
        path: "/tracks/Aritra_MONDAL_Data_Analyst_FR.pdf",
        filename: "Aritra_MONDAL_Data_Analyst_FR.pdf",
      },
      "en-france": {
        path: "/tracks/Aritra_MONDAL_Data_Analyst_EN_France.pdf",
        filename: "Aritra_MONDAL_Data_Analyst_EN_France.pdf",
      },
      "en-global": {
        path: "/tracks/Aritra_MONDAL_Data_Analyst_EN_Global_ATS.pdf",
        filename: "Aritra_MONDAL_Data_Analyst_EN_Global_ATS.pdf",
      },
    },
  },
  {
    id: "cybersecurity",
    labelEn: "Cybersecurity & Systems",
    labelFr: "Cybersécurité & Systèmes",
    shortEn: "Cyber / Sys",
    shortFr: "Cyber / Sys",
    roleHintEn: "SNORT IDS, PCAP/Nessus, Fortinet NSE 1-3, Linux, DevSecOps",
    roleHintFr: "SNORT IDS, PCAP/Nessus, Fortinet NSE 1-3, Linux, DevSecOps",
    files: {
      fr: {
        path: "/tracks/Aritra_MONDAL_Cybersecurity_FR.pdf",
        filename: "Aritra_MONDAL_Cybersecurity_FR.pdf",
      },
      "en-france": {
        path: "/tracks/Aritra_MONDAL_Cybersecurity_EN_France.pdf",
        filename: "Aritra_MONDAL_Cybersecurity_EN_France.pdf",
      },
      "en-global": {
        path: "/tracks/Aritra_MONDAL_Cybersecurity_EN_Global_ATS.pdf",
        filename: "Aritra_MONDAL_Cybersecurity_EN_Global_ATS.pdf",
      },
    },
  },
];

/**
 * Returns versioned CV asset URLs (busting browser/CDN caches after CV updates)
 * and standardized download filenames for the requested default language.
 */
export function getCvAsset(locale: "en" | "fr") {
  return getCvTrackAsset("flagship", locale === "fr" ? "fr" : "en-france");
}

/**
 * Resolves any CV track (flagship or specialized full-time track) and edition
 * into versioned static href, iframe source, and clean download filename.
 */
export function getCvTrackAsset(trackId: CvTrackId, edition: CvEdition) {
  const track = CV_TRACKS.find((t) => t.id === trackId) ?? CV_TRACKS[0];
  const file = track.files[edition];
  const href = `${file.path}?v=${CV_ASSET_VERSION}`;

  return {
    track,
    href,
    iframeSrc: `${href}#toolbar=0&navpanes=0&view=FitH`,
    filename: file.filename,
  };
}
