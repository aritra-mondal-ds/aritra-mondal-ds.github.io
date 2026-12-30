import { SkillCategory, Certification } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "ml-ai",
    title: "Machine Learning, AI & Analytics",
    description:
      "Predictive modeling, gradient boosting, deep sequence and RL models, experiment tracking, and data visualisation.",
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
      { name: "Predictive Modeling", level: "Core", highlight: true },
      { name: "Data Visualisation & Excel", level: "Core" },
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering, Cloud & Databases",
    description:
      "Distributed ETL on AWS EMR and S3, relational data modeling, and vector search storage.",
    icon: "Database",
    accentColor: "cyan",
    skills: [
      { name: "Apache Spark & PySpark", level: "Core", highlight: true },
      { name: "Scala", level: "Core", highlight: true },
      { name: "AWS EMR & AWS S3", level: "Core", highlight: true },
      { name: "ETL Pipelines", level: "Core", highlight: true },
      { name: "SQL", level: "Core", highlight: true },
      { name: "PostgreSQL", level: "Core", highlight: true },
      { name: "pgvector", level: "Advanced" },
      { name: "Neo4j", level: "Advanced" },
    ],
  },
  {
    id: "genai-devops",
    title: "GenAI, APIs & Automation",
    description:
      "Hybrid RAG services, local LLM pipelines, containerization, and CI/CD workflows.",
    icon: "Cloud",
    accentColor: "sky",
    skills: [
      { name: "FastAPI", level: "Advanced", highlight: true },
      { name: "Docker Compose", level: "Advanced", highlight: true },
      { name: "Ollama & Local Embeddings", level: "Advanced", highlight: true },
      { name: "BM25 & RRF Retrieval", level: "Advanced" },
      { name: "Jenkins", level: "Core", highlight: true },
      { name: "Git, GitHub & Bitbucket", level: "Core", highlight: true },
      { name: "Visual Studio", level: "Core" },
      { name: "LaTeX & Jira", level: "Proficient" },
    ],
  },
  {
    id: "security-mobile",
    title: "Security, Networks & Mobile",
    description:
      "Intrusion detection, packet inspection, vulnerability scanning, and Android REST integrations.",
    icon: "Shield",
    accentColor: "emerald",
    skills: [
      { name: "SNORT IDS", level: "Core", highlight: true },
      { name: "TCP/IP, UDP & ICMP", level: "Core", highlight: true },
      { name: "Wireshark & Nessus", level: "Advanced", highlight: true },
      { name: "Fortinet NSE 1-3 principles", level: "Advanced" },
      { name: "CEH v10 foundations", level: "Advanced" },
      { name: "Android Studio", level: "Proficient" },
      { name: "Java & Kotlin", level: "Proficient" },
      { name: "Postman & REST API", level: "Proficient" },
    ],
  },
];

export const certificationsData: Certification[] = [
  {
    name: "Fortinet NSE 1-3",
    issuer: "Fortinet",
    dateOrStatus: "Certified, May-June 2026",
    verified: true,
    verifyUrl: "https://www.fortinet.com/training/certification",
  },
  {
    name: "CEH v10 (#ECC9820153647)",
    issuer: "EC-Council",
    dateOrStatus: "2019–2022 (Issued Jun 2019 · Expired Jun 2022)",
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
    dateOrStatus: "In Preparation, Target 2027",
    verified: false,
  },
];
