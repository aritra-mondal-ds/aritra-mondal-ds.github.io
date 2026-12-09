import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "autonomous-recruiter-swarm",
    title: "Autonomous Multi-Agent Recruiter Swarm",
    tagline:
      "Privacy-preserving local multi-agent orchestration (Scout, Tailor, Apply, Tracker) running offline with HITL Playwright automation.",
    category: "GenAI & Agentic AI",
    liveBadge: "Agentic AI / Local LLM",
    metrics: [
      { value: "4 Agents", label: "Scout · Tailor · Apply · Tracker" },
      { value: "100% Local", label: "Ollama on RTX 3060 (12GB)" },
      { value: "HITL Gate", label: "Playwright + SQLite + IMAP" },
    ],
    problem:
      "Manual ATS keyword tailoring, formatting 1-page LaTeX resumes cleanly, and tracking application threads across portals wastes hours while cloud AI tools expose sensitive personal CV data externally.",
    solution:
      "Designed an end-to-end 4-agent Python pipeline powered by local Ollama models (qwen2.5:14b / llama3.1:8b + local embeddings) that performs ATS keyword gap extraction and compiles tailored 1-page LaTeX/PDF CVs and cover letters.",
    production:
      "Runs fully offline on a local NVIDIA RTX 3060 (12GB VRAM) with Playwright/CDP form automation gated by strict Human-in-the-Loop (HITL) approval before submission and SQLite + IMAP application telemetry tracking.",
    businessImpact:
      "Eliminated external LLM data exposure and ATS layout regressions while keeping full candidate control via an auditable HITL approval checkpoint.",
    techStack: [
      "Python",
      "Ollama (qwen2.5 / llama3.1)",
      "Playwright / CDP",
      "SQLite + IMAP",
      "LaTeX (tectonic / pdflatex)",
      "Local Embeddings",
    ],
    links: {},
    featured: true,
  },
  {
    id: "french-security-rag",
    title: "French Security & Compliance RAG Assistant (ANSSI / CNIL)",
    tagline:
      "Cited French regulatory RAG over ANSSI & CNIL guides using hybrid BM25 + pgvector search, reranking, and prompt-injection tests.",
    category: "GenAI & Agentic AI",
    liveBadge: "hit@5=0.78 · 92% Faithfulness",
    metrics: [
      { value: "0.78", label: "hit@5 (50 Annotated Q&A)" },
      { value: "0.80", label: "Mean Reciprocal Rank (MRR)" },
      { value: "92%", label: "Answer Faithfulness Score" },
    ],
    problem:
      "Security teams querying dense French ANSSI and CNIL regulatory PDFs face unverified LLM hallucinations, missing page citations, and exposure to indirect prompt-injection attacks hidden inside ingested documents.",
    solution:
      "Built a containerized FastAPI + PostgreSQL/pgvector French RAG service combining BM25 lexical search and dense embeddings via Reciprocal Rank Fusion (RRF), cross-encoder reranking, and anti-hallucination refusal filtering.",
    production:
      "Packaged via Docker Compose with structured telemetry logging and an automated GitHub Actions CI suite evaluating a 50-question annotated benchmark alongside poisoned-document indirect prompt-injection resistance tests.",
    businessImpact:
      "Delivers verifiable regulatory answers grounded in exact document and page citations while enforcing refusal on out-of-scope queries and adversarial document payloads.",
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL / pgvector",
      "BM25 + RRF Hybrid Search",
      "Cross-Encoder Reranker",
      "Docker Compose",
      "GitHub Actions CI",
    ],
    links: {},
    featured: true,
  },
  {
    id: "airline-demand-forecasting",
    title: "Production Airline Demand Forecasting & Distributed ML",
    tagline:
      "Large-scale Spark & Scala distributed forecasting and ETL pipeline across 300+ PNR booking attributes on AWS EMR.",
    category: "MLOps & Systems",
    liveBadge: "Production at Amadeus",
    metrics: [
      { value: "35%", label: "ETL Latency Drop (PySpark → Scala)" },
      { value: "50%", label: "Manual Ops Drop (Jenkins CI/CD)" },
      { value: "300+", label: "PNR Attributes (History to 2010)" },
    ],
    problem:
      "Global airline demand forecasting exhibits complex route seasonality and massive PNR dataset cardinality. Legacy PySpark jobs incurred heavy JVM-Python IPC serialization bottlenecks and manual release steps on AWS EMR.",
    solution:
      "Re-architected critical PySpark feature and demand forecasting transformations into compiled Scala on AWS EMR, optimizing Catalyst physical execution plans and partitioned Amazon S3 Parquet data lakes.",
    production:
      "Automated end-to-end build, regression tests, artifact deployment, and predictions-vs-actuals monitoring via Jenkins and Bash workflows while upholding enterprise MCO production SLAs.",
    businessImpact:
      "Verified 35% reduction in batch ETL latency and 50% reduction in manual operational interventions, delivering reliable demand forecasts on schedule for airline revenue management.",
    techStack: [
      "Apache Spark",
      "Scala",
      "PySpark",
      "AWS EMR",
      "AWS S3 / Parquet",
      "Jenkins CI/CD",
      "Bash",
      "Python",
    ],
    links: {},
    featured: true,
  },
  {
    id: "financial-time-series-forecasting",
    title: "Financial Time-Series, RL (PPO) & Alpha Platform",
    tagline:
      "Multi-source ingestion (CCXT, yfinance, MT5), 73+ alpha features, XGBoost/LSTM/PPO modeling, and purged walk-forward CV.",
    category: "Time-Series & Forecasting",
    liveBadge: "Open Source / Quant & RL",
    metrics: [
      { value: "73+", label: "Engineered Alpha Features" },
      { value: "XGB / LSTM / PPO", label: "Purged Walk-Forward CV" },
      { value: "0 Leakage", label: "Strict Temporal Validation" },
    ],
    problem:
      "Financial series suffer from severe non-stationarity, regime shifts, and overlapping prediction labels; standard k-fold cross-validation introduces subtle lookahead bias while monolithic research scripts complicate live execution.",
    solution:
      "Engineered a decoupled research platform ingesting CCXT, yfinance, and MT5 feeds, computing 73+ volatility-scaled alpha indicators for XGBoost, LSTM, LightGBM, and PPO reinforcement learning agents tracked with MLflow.",
    production:
      "Enforced strict purged walk-forward cross-validation paired with an independent execution gateway repository handling reproducible model contracts and live risk guards.",
    businessImpact:
      "Eliminated temporal lookahead leakage during strategy evaluation and cleanly separated offline MLflow experimentation from execution routing.",
    techStack: [
      "Python",
      "XGBoost",
      "LightGBM",
      "PyTorch / LSTM",
      "RL (PPO)",
      "MLflow",
      "CCXT / yfinance / MT5",
      "Parquet",
    ],
    links: {
      github: "https://github.com/aritra-mondal-ds/alpha-research-platform",
      demo: "https://github.com/aritra-mondal-ds/mt5-execution-gateway",
      demoLabel: "Execution Gateway",
    },
    featured: true,
  },
  {
    id: "book-rating-prediction",
    title: "Book Rating Prediction & RecSys Ranking Pipeline",
    tagline:
      "Applied regression & recommendation across 10,000+ items with Optuna hyperparameter tuning and TreeSHAP explainability.",
    category: "Applied Predictive Modeling",
    liveBadge: "Applied ML / RMSE",
    metrics: [
      { value: "10,000+", label: "Catalog Records Modeled" },
      { value: "Optuna", label: "Bayesian Search Optimization" },
      { value: "TreeSHAP", label: "Feature Attribution Vectors" },
    ],
    problem:
      "High-dimensional catalog recommendation and rating prediction struggle with cold-start metadata gaps, noisy user preferences, and opaque black-box scoring decisions.",
    solution:
      "Built an applied ML pipeline combining collaborative interaction signals and item metadata across gradient-boosted ensembles (LightGBM, CatBoost, Scikit-learn) tuned via Bayesian Optuna search.",
    production:
      "Evaluated strictly on held-out validation splits using MSE and RMSE benchmarks, integrating TreeSHAP attribution plots to verify feature impact and mitigate cold-start degradation.",
    businessImpact:
      "Improved ranking transparency and prediction consistency across sparse 10,000+ record catalogs with auditable feature importance.",
    techStack: [
      "Python",
      "LightGBM",
      "CatBoost",
      "Scikit-learn",
      "Optuna",
      "TreeSHAP",
      "Pandas / NumPy",
    ],
    links: {},
    featured: true,
  },
  {
    id: "snort-intrusion-detection",
    title: "SNORT Network IDS & Telemetry Optimization",
    tagline:
      "Real-time TCP/IP, UDP & ICMP packet inspection, heuristic rule pruning, and Wireshark/Nessus validation (BSc IEEE Thesis).",
    category: "Cybersecurity & Systems",
    liveBadge: "~20% Fewer False Alerts",
    metrics: [
      { value: "~20%", label: "False Positive Reduction" },
      { value: "TCP/UDP/ICMP", label: "Deep Packet Inspection" },
      { value: "BSc Thesis", label: "30,000-Word IEEE Study" },
    ],
    problem:
      "Enterprise network sensors inspect high volumes of raw traffic where overly broad default signatures flood analysts with false-positive alerts without improving real threat visibility.",
    solution:
      "Deployed and tuned a SNORT Intrusion Detection System across TCP/IP, UDP, and ICMP streams, authoring custom heuristic detection rules validated against Wireshark PCAP captures and Nessus scans.",
    production:
      "Evaluated across segmented GNS3 and Cisco Packet Tracer VLAN/routing topologies under simulated scan and volumetric traffic scenarios as part of a 30,000-word IEEE BSc research thesis.",
    businessImpact:
      "Reduced false-positive alarms by ~20% while preserving detection coverage for reconnaissance scans and anomalous packet payloads.",
    techStack: [
      "SNORT IDS",
      "Wireshark (PCAP)",
      "TCP/IP / UDP / ICMP",
      "Nessus",
      "GNS3 / Packet Tracer",
      "Linux / Bash",
    ],
    links: {},
    featured: true,
  },
];
