import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "french-security-rag",
    title: "French Security & Compliance RAG Assistant (ANSSI / CNIL)",
    tagline:
      "Containerized FastAPI and PostgreSQL/pgvector hybrid RAG service over French ANSSI and CNIL guides with BM25, RRF, cross-encoder reranking, and refusal filtering.",
    category: "GenAI & RAG",
    liveBadge: "GenAI & RAG",
    metrics: [
      { value: "BM25 + Dense", label: "Hybrid RRF Retrieval" },
      { value: "Reranked", label: "Cross-Encoder Scoring" },
      { value: "Dockerized", label: "FastAPI + pgvector" },
    ],
    problem:
      "Dense French ANSSI and CNIL regulatory documents are difficult to search reliably, and ungrounded LLM answers risk fabricating guidance or answering out-of-scope questions.",
    solution:
      "Built a containerized FastAPI and PostgreSQL/pgvector French RAG service combining BM25 lexical search and dense embeddings via Reciprocal Rank Fusion (RRF), cross-encoder reranking, and anti-hallucination refusal filtering.",
    production:
      "Packaged with Docker Compose for reproducible local deployment, separating ingestion, hybrid retrieval, reranking, and refusal logic cleanly inside FastAPI services.",
    businessImpact:
      "Improves traceability when querying French security and compliance guidelines by pairing retrieved context with explicit refusal filtering on unsupported questions.",
    techStack: [
      "Docker Compose",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "BM25",
      "RRF",
    ],
    links: {},
    featured: true,
  },
  {
    id: "alpha-research-platform",
    title: "Alpha Research Platform",
    tagline:
      "Decoupled research platform ingesting CCXT, yfinance, and MT5 feeds with 73+ volatility-scaled alpha indicators for XGBoost, LSTM, LightGBM, and PPO agents tracked in MLflow.",
    category: "Quant ML & Deep RL",
    liveBadge: "Open Source",
    metrics: [
      { value: "73+", label: "Volatility-Scaled Indicators" },
      { value: "3 Feeds", label: "CCXT · yfinance · MT5" },
      { value: "MLflow", label: "XGB · LSTM · LGBM · PPO" },
    ],
    problem:
      "Monolithic research scripts mix data ingestion, indicator engineering, and model training, making multi-feed experiments hard to reproduce across tabular and reinforcement learning models.",
    solution:
      "Built a decoupled research platform ingesting CCXT, yfinance, and MT5 feeds and computing 73+ volatility-scaled alpha indicators for XGBoost, LSTM, LightGBM, and PPO reinforcement learning agents tracked with MLflow.",
    production:
      "Separated offline experiment tracking in MLflow from the companion MT5 execution gateway repository so research code and execution routing remain independent.",
    businessImpact:
      "Standardizes multi-source market feature computation and reproducible MLflow comparisons across gradient-boosted, deep sequence, and PPO models.",
    techStack: [
      "Python",
      "CCXT",
      "yfinance",
      "MT5",
      "XGBoost",
      "LSTM",
      "LightGBM",
      "PPO",
      "MLflow",
    ],
    links: {
      github: "https://github.com/aritra-mondal-ds/alpha-research-platform",
      demo: "https://github.com/aritra-mondal-ds/mt5-execution-gateway",
      demoLabel: "Execution Gateway",
    },
    featured: true,
  },
  {
    id: "autonomous-recruiter-swarm",
    title: "Autonomous Multi-Agent Recruiter Swarm",
    tagline:
      "Privacy-first local 4-agent Python pipeline running Ollama models and local embeddings for ATS gap extraction and deterministic 1-page LaTeX/PDF CV compilation.",
    category: "Agentic AI",
    liveBadge: "Local Privacy-First AI",
    metrics: [
      { value: "4 Agents", label: "Python Orchestration" },
      { value: "Ollama", label: "Local Models & Embeddings" },
      { value: "1-Page PDF", label: "Deterministic LaTeX" },
    ],
    problem:
      "Tailoring CVs and cover letters manually takes hours and risks breaking 1-page layouts, while cloud LLM tools require uploading personal resume data to external APIs.",
    solution:
      "Built an end-to-end 4-agent Python pipeline powered by local Ollama models (qwen3.5:9b / qwen2.5:14b / llama3.1:8b plus local embeddings) that performs ATS keyword gap extraction and compiles tailored 1-page LaTeX/PDF CVs and cover letters.",
    production:
      "Executes locally via Ollama with deterministic LaTeX compilation templates to enforce consistent single-page PDF formatting without sending personal documents to external cloud LLM APIs.",
    businessImpact:
      "Keeps personal application data on-device while reducing repetitive tailoring friction and maintaining reliable 1-page PDF output.",
    techStack: ["Python", "Ollama", "Local Embeddings", "LaTeX"],
    links: {},
    featured: true,
  },
  {
    id: "book-rating-prediction",
    title: "Book Rating Prediction & RecSys Ranking Pipeline (DSTI MSc Coursework)",
    tagline:
      "Applied ML pipeline combining collaborative interaction signals and item metadata across LightGBM, CatBoost, and Scikit-learn tuned with Optuna.",
    category: "Applied ML",
    liveBadge: "DSTI MSc Coursework",
    metrics: [
      { value: "3 Families", label: "LightGBM · CatBoost · sklearn" },
      { value: "Optuna", label: "Bayesian Search Tuning" },
      { value: "RecSys", label: "Collaborative + Metadata" },
    ],
    problem:
      "Rating prediction and catalog ranking degrade when relying solely on sparse interactions or untuned default hyperparameters.",
    solution:
      "Built an applied ML pipeline combining collaborative interaction signals and item metadata across gradient-boosted ensembles (LightGBM, CatBoost, Scikit-learn) tuned via Bayesian Optuna search.",
    production:
      "Structured as reproducible DSTI MSc coursework scripts comparing feature pipelines and tuned model families under consistent evaluation splits.",
    businessImpact:
      "Demonstrates systematic feature blending and Bayesian hyperparameter tuning for recommendation and rating prediction tasks.",
    techStack: ["Python", "LightGBM", "CatBoost", "Scikit-learn", "Optuna"],
    links: {
      github: "https://github.com/aritra-mondal-ds/BooksRatingPredictionModel",
    },
    featured: true,
  },
  {
    id: "snort-intrusion-detection",
    title: "SNORT Network IDS & Telemetry Optimization",
    tagline:
      "Northumbria BSc thesis: SNORT IDS configuration and heuristic rule tuning in a SOHO environment across TCP/IP, UDP, and ICMP (approx. -20% false positives).",
    category: "Cybersecurity & IDS",
    liveBadge: "Northumbria BSc Thesis",
    metrics: [
      { value: "≈ -20%", label: "False Positives" },
      { value: "30,000 Words", label: "BSc Honours Thesis" },
      { value: "SOHO", label: "Wireshark & Nessus" },
    ],
    problem:
      "Default intrusion detection signatures generate noisy false-positive alerts on small office and home office (SOHO) traffic, obscuring real anomalies.",
    solution:
      "Deployed and tuned a SNORT Intrusion Detection System in a SOHO environment across TCP/IP, UDP, and ICMP streams, authoring custom heuristic detection rules validated against Wireshark PCAP captures and Nessus scans.",
    production:
      "Documented configuration steps, packet-capture validation, and comparative alert counts inside a 30,000-word BSc (Hons) Computer Security thesis at Northumbria University, Newcastle.",
    businessImpact:
      "Achieved approx. -20% false positives while keeping visibility into targeted network scan and packet anomalies.",
    techStack: [
      "SNORT IDS",
      "TCP/IP",
      "UDP",
      "ICMP",
      "Wireshark",
      "Nessus",
    ],
    links: {},
    featured: false,
  },
];
