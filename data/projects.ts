import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "airline-demand-forecasting",
    title: "Production Airline Demand Forecasting & Distributed ML",
    tagline: "Large-scale Spark & Scala distributed feature and demand forecasting pipeline on AWS EMR.",
    category: "MLOps & Systems",
    liveBadge: "Production at Amadeus",
    metrics: [
      { value: "35%", label: "ETL Speedup (PySpark → Scala)" },
      { value: "Multi-GB/day", label: "Parquet Volume Processed" },
      { value: "100%", label: "Automated Jenkins CI/CD" },
    ],
    problem:
      "Global flight demand exhibits intense non-linear seasonality, high cardinality across flight routes, and massive data volume. Legacy PySpark ETL jobs experienced JVM-Python serialization bottlenecks and high cluster memory overhead on AWS EMR.",
    solution:
      "Engineered an enterprise-grade demand forecasting and feature extraction pipeline. Migrated performance-critical PySpark data transformations to native Scala, taking advantage of Catalyst optimizer passes and zero-copy JVM execution.",
    production:
      "Executed on distributed AWS EMR clusters reading from compressed S3 Parquet lakes. Automated complete build, lint, unit testing, and deployment cycles via Jenkins pipelines orchestrated with robust Bash tooling.",
    businessImpact:
      "Reduced ETL runtime latency by 35%, cutting AWS EMR cluster compute bills and delivering updated flight booking demand forecasts hours earlier for revenue management algorithms.",
    techStack: [
      "Apache Spark",
      "Scala",
      "PySpark",
      "AWS EMR",
      "AWS S3",
      "Jenkins CI/CD",
      "Parquet",
      "Python",
    ],
    links: {
      github: "https://github.com/aritra-mondal-ds",
    },
    featured: true,
  },
  {
    id: "financial-time-series-forecasting",
    title: "Quant Alpha Research Platform & MT5 Execution Gateway",
    tagline: "Decoupled quant lab (73+ stationary features, Triple-Barrier labeling, purged walk-forward CV) & async Polars execution gateway.",
    category: "Time-Series & Forecasting",
    liveBadge: "Open Source / Dual Repo",
    metrics: [
      { value: "73+", label: "Stationary Alpha Features" },
      { value: "LightGBM / XGB", label: "Optuna & Triple-Barrier" },
      { value: "0 Lookahead", label: "Purged & Embargoed CV" },
    ],
    problem:
      "Financial markets exhibit severe non-stationarity, regime shifts, and label overlap. Naive k-fold cross-validation causes critical lookahead leakage, while tightly coupled research/execution monoliths risk unstable live inference.",
    solution:
      "Architected two decoupled repositories: alpha-research-platform (CCXT, yfinance, MT5 ingestion, 73+ volatility-scaled features, López de Prado Triple-Barrier labeling, LightGBM/XGBoost/PyTorch with Optuna & MLflow) paired with mt5-execution-gateway (AsyncIO/Polars sub-millisecond inference bridge).",
    production:
      "Enforced purged & embargoed walk-forward cross-validation with dynamic slippage and proportional fee simulation. Added real-time RiskEngine, DrawdownBreaker, and Spread/Slippage Guards (<10 bps) with Pydantic validation and Arrow/Parquet persistence.",
    businessImpact:
      "Eliminated lookahead and label-overlap leakage, standardized reproducible serialized model contracts (model.json + meta.json), and established safe out-of-sample risk-adjusted evaluation.",
    techStack: [
      "Python",
      "LightGBM",
      "XGBoost",
      "Optuna",
      "Polars",
      "PyTorch",
      "MLflow",
      "Apache Arrow / Parquet",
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
    title: "High-Dimensional Recommendation & Ranking Engine",
    tagline: "Collaborative & content-based affinity scoring with Bayesian hyperparameter optimization and SHAP explainability.",
    category: "Applied Predictive Modeling",
    liveBadge: "Ranking & Explainability",
    metrics: [
      { value: "Top-K", label: "Ranking & Rating Affinity" },
      { value: "Bayesian", label: "Optuna Hyperparameter Tuning" },
      { value: "SHAP", label: "Feature Attribution & Interpretability" },
    ],
    problem:
      "Modern recommender platforms face acute challenges with high-cardinality interaction matrices, cold-start latency, and sparse user feedback. Black-box recommendation heuristics degrade user engagement and provide zero transparency to product and operational teams.",
    solution:
      "Engineered an end-to-end hybrid recommendation and regression framework combining collaborative interaction signals with structured content embeddings. Designed an automated feature extraction pipeline capturing temporal interaction decay and user bias, optimized via Bayesian hyperparameter search (Optuna) across ensemble architectures (LightGBM, Scikit-learn).",
    production:
      "Enforced rigorous train/validation/test splits, benchmarked against Root Mean Squared Error (RMSE), Mean Absolute Error (MAE), and ranking metrics. Integrated TreeSHAP explainability vectors to quantify feature attribution and validate model decisions before deployment.",
    businessImpact:
      "Delivered an interpretable, production-ready ranking engine that boosts personalized relevance, mitigates cold-start drop-off, and provides product teams with actionable drivers of user engagement and retention.",
    techStack: [
      "Python",
      "LightGBM",
      "Scikit-learn",
      "Optuna",
      "SHAP",
      "Feature Engineering",
      "Pandas / NumPy",
      "Model Interpretability",
    ],
    links: {
      github: "https://github.com/aritra-mondal-ds",
    },
    featured: true,
  },
  {
    id: "snort-intrusion-detection",
    title: "High-Throughput Network IDS & Traffic Classifier",
    tagline: "Rule optimization & traffic pattern telemetry across TCP/IP, UDP, and ICMP protocols.",
    category: "Cybersecurity & Graph AI",
    liveBadge: "Systems & Security",
    metrics: [
      { value: "20%", label: "False Positive Reduction" },
      { value: "3 Protocols", label: "Deep TCP/UDP/ICMP Inspection" },
      { value: "Real-Time", label: "Packet Telemetry Stream" },
    ],
    problem:
      "Enterprise networks generate gigabytes of raw packet traffic. Traditional signature rules trigger overwhelming volumes of false positive alerts, exhausting security analysts and slowing threat response.",
    solution:
      "Deployed and calibrated a SNORT Intrusion Detection System. Designed custom packet analysis rules and traffic heuristics for TCP, UDP, and ICMP vectors, isolating malicious payloads from benign network noise.",
    production:
      "Implemented streamlined logging and telemetry aggregation, benchmarking detection rates under simulated volumetric attack scenarios and stress-testing packet capture engines.",
    businessImpact:
      "Reduced false-positive alarm rates by approximately 20% while retaining high-sensitivity detection of stealth scans and payload anomalies, substantially reducing analyst alert fatigue.",
    techStack: [
      "SNORT IDS",
      "Network Telemetry",
      "TCP/IP / UDP / ICMP",
      "Linux / Bash",
      "Packet Analysis",
      "Security Heuristics",
    ],
    links: {
      github: "https://github.com/aritra-mondal-ds",
    },
    featured: true,
  },
];
