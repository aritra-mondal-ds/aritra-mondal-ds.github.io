import { SkillCategory, Certification } from "@/types";

export const skillCategoriesFr: SkillCategory[] = [
  {
    id: "ml-ai",
    title: "Machine Learning, IA & RL",
    description: "Modélisation statistique en production, prévision, évaluation GenAI et ranking interprétable.",
    icon: "Brain",
    accentColor: "indigo",
    skills: [
      { name: "Python & R", level: "Core", highlight: true },
      { name: "Scikit-learn, XGBoost & LightGBM", level: "Core", highlight: true },
      { name: "Séries Temporelles & RL (PPO)", level: "Core", highlight: true },
      { name: "CatBoost & PyTorch / LSTM", level: "Advanced" },
      { name: "Matplotlib & Seaborn", level: "Advanced" },
      { name: "Optimisation Bayésienne (Optuna)", level: "Advanced" },
      { name: "Explicabilité TreeSHAP", level: "Core" },
      { name: "Validation Walk-Forward Purgée", level: "Advanced" },
    ],
  },
  {
    id: "big-data",
    title: "Big Data, SQL & Bases Vectorielles",
    description: "Pipelines distribués, data lakes colonnaires, modélisation relationnelle et recherche hybride.",
    icon: "Database",
    accentColor: "cyan",
    skills: [
      { name: "Apache Spark & Scala", level: "Core", highlight: true },
      { name: "PySpark & Optimisation Catalyst", level: "Core", highlight: true },
      { name: "AWS EMR & Data Lakes S3 Parquet", level: "Core", highlight: true },
      { name: "SQL Avancé (Fenêtrage, CTEs)", level: "Core", highlight: true },
      { name: "PostgreSQL & pgvector", level: "Advanced", highlight: true },
      { name: "DuckDB & SQLite", level: "Advanced" },
      { name: "Base Graphe Neo4j", level: "Advanced", highlight: true },
      { name: "Pandas & NumPy", level: "Core" },
    ],
  },
  {
    id: "cloud-mlops",
    title: "GenAI, MLOps & Systèmes Cloud",
    description: "Automatisation CI/CD, APIs RAG hybrides, conteneurisation et outillage Linux.",
    icon: "Cloud",
    accentColor: "sky",
    skills: [
      { name: "AWS (EMR, S3, EC2, IAM)", level: "Core", highlight: true },
      { name: "Jenkins CI/CD & GitHub Actions", level: "Core", highlight: true },
      { name: "Docker & Docker Compose", level: "Advanced", highlight: true },
      { name: "FastAPI & Postman / APIs REST", level: "Advanced", highlight: true },
      { name: "Ollama & Embeddings Locaux", level: "Advanced" },
      { name: "MLflow & Jupyter", level: "Advanced" },
      { name: "Automatisation Playwright", level: "Advanced" },
      { name: "Linux/UNIX, Bash, Git / Bitbucket", level: "Core", highlight: true },
    ],
  },
  {
    id: "systems-security",
    title: "Sécurité, Réseaux & Labs",
    description: "Télémétrie réseau, détection d'intrusion, labs systèmes et notions d'infrastructure.",
    icon: "Shield",
    accentColor: "emerald",
    skills: [
      { name: "Télémétrie TCP/IP, UDP & ICMP", level: "Core", highlight: true },
      { name: "SNORT IDS & Règles Heuristiques", level: "Core", highlight: true },
      { name: "Wireshark (PCAP) & Nessus", level: "Advanced" },
      { name: "Java, Kotlin & C++", level: "Proficient" },
      { name: "Fortinet NSE 1–3", level: "Advanced" },
      { name: "CCNA / GNS3 / Packet Tracer (Lab)", level: "Proficient" },
      { name: "Windows Server AD/DNS/DHCP (Lab)", level: "Proficient" },
      { name: "VMware / Proxmox & Terraform / K8s (Notions)", level: "Proficient" },
    ],
  },
];

export const certificationsDataFr: Certification[] = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    dateOrStatus: "En cours (2026)",
    verifyUrl: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
  },
  {
    name: "Neo4j Certified Professional",
    issuer: "Neo4j GraphAcademy",
    dateOrStatus: "Certifié en 2024",
    verifyUrl: "https://graphacademy.neo4j.com/",
  },
  {
    name: "Fortinet NSE 1, 2 & 3 — Sécurité Réseau",
    issuer: "Fortinet Training Institute",
    dateOrStatus: "Obtenues mai–juin 2026",
    verifyUrl: "https://www.fortinet.com/training/certification",
  },
];
