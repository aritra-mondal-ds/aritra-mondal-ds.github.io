import { SkillCategory, Certification } from "@/types";

export const skillCategoriesFr: SkillCategory[] = [
  {
    id: "ml-ai",
    title: "Machine Learning, IA & Analytics",
    description:
      "Modélisation prédictive, gradient boosting, modèles séquentiels et RL, suivi d'expériences et visualisation de données.",
    icon: "Brain",
    accentColor: "indigo",
    skills: [
      { name: "Python", level: "Core", highlight: true },
      { name: "XGBoost & LightGBM", level: "Core", highlight: true },
      { name: "CatBoost & Scikit-learn", level: "Core", highlight: true },
      { name: "LSTM & PPO", level: "Advanced" },
      { name: "Optuna", level: "Advanced" },
      { name: "MLflow", level: "Advanced" },
      { name: "Pandas & NumPy", level: "Core", highlight: true },
      { name: "Modélisation prédictive", level: "Core", highlight: true },
      { name: "Visualisation & Excel", level: "Core" },
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering, Cloud & Bases",
    description:
      "ETL distribués sur AWS EMR et S3, bases relationnelles et recherche vectorielle.",
    icon: "Database",
    accentColor: "cyan",
    skills: [
      { name: "Apache Spark & PySpark", level: "Core", highlight: true },
      { name: "Scala", level: "Core", highlight: true },
      { name: "AWS EMR & AWS S3", level: "Core", highlight: true },
      { name: "Pipelines ETL", level: "Core", highlight: true },
      { name: "SQL", level: "Core", highlight: true },
      { name: "PostgreSQL", level: "Core", highlight: true },
      { name: "pgvector", level: "Advanced" },
      { name: "Neo4j", level: "Advanced" },
    ],
  },
  {
    id: "genai-devops",
    title: "GenAI, API & Automatisation",
    description:
      "Services RAG hybrides, pipelines LLM locaux, conteneurisation et intégration continue.",
    icon: "Cloud",
    accentColor: "sky",
    skills: [
      { name: "FastAPI", level: "Advanced", highlight: true },
      { name: "Docker Compose", level: "Advanced", highlight: true },
      { name: "Ollama & Embeddings locaux", level: "Advanced", highlight: true },
      { name: "BM25 & RRF", level: "Advanced" },
      { name: "Jenkins", level: "Core", highlight: true },
      { name: "Git, GitHub & Bitbucket", level: "Core", highlight: true },
      { name: "Visual Studio", level: "Core" },
      { name: "LaTeX & Jira", level: "Proficient" },
    ],
  },
  {
    id: "security-mobile",
    title: "Sécurité, Réseaux & Mobile",
    description:
      "Détection d'intrusion, analyse de paquets, scans de vulnérabilités et intégration d'API sous Android.",
    icon: "Shield",
    accentColor: "emerald",
    skills: [
      { name: "SNORT IDS", level: "Core", highlight: true },
      { name: "TCP/IP, UDP & ICMP", level: "Core", highlight: true },
      { name: "Wireshark & Nessus", level: "Advanced", highlight: true },
      { name: "Notions Fortinet NSE 1-3", level: "Advanced" },
      { name: "Socle CEH v10", level: "Advanced" },
      { name: "Android Studio", level: "Proficient" },
      { name: "Java & Kotlin", level: "Proficient" },
      { name: "Postman & REST API", level: "Proficient" },
    ],
  },
];

export const certificationsDataFr: Certification[] = [
  {
    name: "Fortinet NSE 1-3",
    issuer: "Fortinet",
    dateOrStatus: "Certifié, mai-juin 2026",
    verified: true,
    verifyUrl: "https://www.fortinet.com/training/certification",
  },
  {
    name: "CEH v10 (#ECC9820153647)",
    issuer: "EC-Council",
    dateOrStatus: "2019–2022 (Délivré juin 2019 · Expiré juin 2022)",
    verified: true,
  },
  {
    name: "Neo4j Certified Professional",
    issuer: "Neo4j GraphAcademy",
    dateOrStatus: "2024",
    verified: true,
    verifyUrl: "https://graphacademy.neo4j.com/",
  },
  {
    name: "AWS Solutions Architect - Associate",
    issuer: "Amazon Web Services",
    dateOrStatus: "En préparation, objectif 2027",
    verified: false,
  },
];
