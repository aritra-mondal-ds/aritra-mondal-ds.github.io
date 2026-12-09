import { SkillCategory, Certification } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "ml-ai",
    title: "Machine Learning, AI & RL",
    description: "Production statistical modeling, forecasting, GenAI evaluation, and interpretable ranking.",
    icon: "Brain",
    accentColor: "indigo",
    skills: [
      { name: "Python & R", level: "Core", highlight: true },
      { name: "Scikit-learn, XGBoost & LightGBM", level: "Core", highlight: true },
      { name: "Time-Series & RL (PPO)", level: "Core", highlight: true },
      { name: "CatBoost & PyTorch / LSTM", level: "Advanced" },
      { name: "Matplotlib & Seaborn", level: "Advanced" },
      { name: "Bayesian Tuning (Optuna)", level: "Advanced" },
      { name: "TreeSHAP Explainability", level: "Core" },
      { name: "Purged Walk-Forward CV", level: "Advanced" },
    ],
  },
  {
    id: "big-data",
    title: "Big Data, SQL & Vector Stores",
    description: "Distributed pipelines, columnar data lakes, relational modeling, and hybrid vector search.",
    icon: "Database",
    accentColor: "cyan",
    skills: [
      { name: "Apache Spark & Scala", level: "Core", highlight: true },
      { name: "PySpark & Catalyst Optimization", level: "Core", highlight: true },
      { name: "AWS EMR & S3 Parquet Lakes", level: "Core", highlight: true },
      { name: "Advanced SQL (Window Functions, CTEs)", level: "Core", highlight: true },
      { name: "PostgreSQL & pgvector", level: "Advanced", highlight: true },
      { name: "DuckDB & SQLite", level: "Advanced" },
      { name: "Neo4j Graph Database", level: "Advanced", highlight: true },
      { name: "Pandas & NumPy", level: "Core" },
    ],
  },
  {
    id: "cloud-mlops",
    title: "GenAI, MLOps & Cloud Systems",
    description: "Automated CI/CD delivery, hybrid RAG APIs, container orchestration, and Linux tooling.",
    icon: "Cloud",
    accentColor: "sky",
    skills: [
      { name: "AWS (EMR, S3, EC2, IAM)", level: "Core", highlight: true },
      { name: "Jenkins CI/CD & GitHub Actions", level: "Core", highlight: true },
      { name: "Docker & Docker Compose", level: "Advanced", highlight: true },
      { name: "FastAPI & Postman / REST APIs", level: "Advanced", highlight: true },
      { name: "Ollama & Local Embeddings", level: "Advanced" },
      { name: "MLflow & Jupyter", level: "Advanced" },
      { name: "Playwright Automation", level: "Advanced" },
      { name: "Linux/UNIX, Bash, Git / Bitbucket", level: "Core", highlight: true },
    ],
  },
  {
    id: "systems-security",
    title: "Security, Networks & Lab Concepts",
    description: "Packet telemetry, intrusion detection, systems administration labs, and foundational concepts.",
    icon: "Shield",
    accentColor: "emerald",
    skills: [
      { name: "TCP/IP, UDP & ICMP Telemetry", level: "Core", highlight: true },
      { name: "SNORT IDS & Heuristic Rules", level: "Core", highlight: true },
      { name: "Wireshark (PCAP) & Nessus", level: "Advanced" },
      { name: "Java, Kotlin & C++", level: "Proficient" },
      { name: "Fortinet NSE 1–3 Principles", level: "Advanced" },
      { name: "CCNA / GNS3 / Packet Tracer (Lab)", level: "Proficient" },
      { name: "Windows Server AD/DNS/DHCP (Lab)", level: "Proficient" },
      { name: "VMware / Proxmox & Terraform / K8s (Notions)", level: "Proficient" },
    ],
  },
];

export const certificationsData: Certification[] = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    dateOrStatus: "In Progress (2026)",
    verifyUrl: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
  },
  {
    name: "Neo4j Certified Professional",
    issuer: "Neo4j Graph Academy",
    dateOrStatus: "Certified 2024",
    verifyUrl: "https://graphacademy.neo4j.com/",
  },
  {
    name: "Fortinet NSE 1, 2 & 3 — Network Security",
    issuer: "Fortinet Training Institute",
    dateOrStatus: "Issued May–June 2026",
    verifyUrl: "https://www.fortinet.com/training/certification",
  },
];
