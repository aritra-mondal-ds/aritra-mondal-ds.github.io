import { Project } from "@/types";

export const projectsDataFr: Project[] = [
  {
    id: "autonomous-recruiter-swarm",
    title: "Autonomous Multi-Agent Recruiter Swarm",
    tagline:
      "Architecture multi-agents locale (Scout, Tailor, Apply, Tracker) hors-ligne avec automatisation Playwright sous validation humaine (HITL).",
    category: "GenAI & Agentic AI",
    liveBadge: "IA Agentique / Local LLM",
    metrics: [
      { value: "4 Agents", label: "Scout · Tailor · Apply · Tracker" },
      { value: "100% Local", label: "Ollama sur RTX 3060 (12 Go)" },
      { value: "HITL", label: "Playwright + SQLite + IMAP" },
    ],
    problem:
      "L'analyse ATS, l'adaptation de CV LaTeX sur 1 page et le suivi multi-portails sont chronophages, tandis que les services cloud exposent des données personnelles sensibles.",
    solution:
      "Conception d'un pipeline Python à 4 agents exécuté localement via Ollama (qwen2.5:14b / llama3.1:8b + embeddings locaux) pour extraire les écarts sémantiques ATS et compiler dynamiquement CV et lettres LaTeX/PDF.",
    production:
      "Déploiement 100% hors-ligne sur RTX 3060 (12 Go VRAM) combinant automatisation navigateur Playwright/CDP verrouillée par validation humaine (HITL) et suivi d'état SQLite + IMAP.",
    businessImpact:
      "Zéro fuite de données vers des APIs tierces, zéro débordement de mise en page PDF et contrôle humain complet avant toute soumission.",
    techStack: [
      "Python",
      "Ollama (qwen2.5 / llama3.1)",
      "Playwright / CDP",
      "SQLite + IMAP",
      "LaTeX (tectonic / pdflatex)",
      "Embeddings Locaux",
    ],
    links: {},
    featured: true,
  },
  {
    id: "french-security-rag",
    title: "Assistant RAG Sécurité & Conformité (ANSSI / CNIL)",
    tagline:
      "Système RAG réglementaire français sur les guides ANSSI & CNIL avec recherche hybride BM25 + pgvector, reranker et tests anti-injection.",
    category: "GenAI & Agentic AI",
    liveBadge: "hit@5=0,78 · Fidélité 92%",
    metrics: [
      { value: "0,78", label: "hit@5 (Benchmark 50 Q&R)" },
      { value: "0,80", label: "Mean Reciprocal Rank (MRR)" },
      { value: "92%", label: "Score de Fidélité (Citations)" },
    ],
    problem:
      "L'interrogation de guides techniques ANSSI et CNIL par LLM expose aux hallucinations, à l'absence de citations vérifiables et aux injections de prompts indirectes dans les documents.",
    solution:
      "Développement d'un backend FastAPI + PostgreSQL/pgvector associant recherche hybride (BM25 + vecteurs denses par fusion RRF), cross-encoder reranker et filtrage strict de refus.",
    production:
      "Conteneurisé via Docker Compose avec journalisation structurée et pipeline CI GitHub Actions exécutant l'évaluation sur 50 Q&R annotées et des tests de résistance sur documents empoisonnés.",
    businessImpact:
      "Réponses réglementaires traçables avec document et numéro de page exacts, tout en bloquant les requêtes hors périmètre et les injections adverses.",
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL / pgvector",
      "Recherche Hybride BM25 + RRF",
      "Cross-Encoder Reranker",
      "Docker Compose",
      "GitHub Actions CI",
    ],
    links: {},
    featured: true,
  },
  {
    id: "airline-demand-forecasting",
    title: "Prévision de Demande Aérienne & ML Distribué en Production",
    tagline:
      "Pipeline distribué Spark & Scala sur AWS EMR et S3 traitant plus de 300 attributs PNR pour le Revenue Management.",
    category: "MLOps & Systems",
    liveBadge: "Production chez Amadeus",
    metrics: [
      { value: "35%", label: "Gain Latence ETL (PySpark → Scala)" },
      { value: "50%", label: "Tâches Manuelles en Moins (CI/CD)" },
      { value: "300+", label: "Attributs PNR (Depuis 2010)" },
    ],
    problem:
      "La prévision de la demande aérienne implique une forte saisonnalité et des volumes PNR massifs. Les traitements PySpark hérités souffraient de goulots de sérialisation JVM-Python et de déploiements manuels.",
    solution:
      "Migration des transformations critiques PySpark vers Scala natif compilé sur AWS EMR, avec optimisation des plans physiques Catalyst et du partitionnement sur data lakes Amazon S3 Parquet.",
    production:
      "Automatisation complète des tests, déploiements d'artifacts et contrôles prédictions-vs-réel via Jenkins et Bash dans le respect des SLAs de production (MCO).",
    businessImpact:
      "Réduction vérifiée de 35% de la latence batch ETL et de 50% des interventions manuelles, fiabilisant la livraison des prévisions pour les moteurs de Revenue Management.",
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
    title: "Moteur Séries Temporelles, RL (PPO) & Alpha Quantitatif",
    tagline:
      "Ingestion multi-sources (CCXT, yfinance, MT5), 73+ indicateurs alpha, XGBoost/LSTM/PPO et validation walk-forward purgée.",
    category: "Time-Series & Forecasting",
    liveBadge: "Open Source / Quant & RL",
    metrics: [
      { value: "73+", label: "Indicateurs Alpha Calculés" },
      { value: "XGB / LSTM / PPO", label: "Suivi d'Expériences MLflow" },
      { value: "0 Fuite", label: "Walk-Forward CV Purgée" },
    ],
    problem:
      "Les séries financières présentent non-stationnarité et changements de régime ; une validation k-fold classique provoque des fuites temporelles critiques entre entraînement et test.",
    solution:
      "Architecture découplée ingérant les flux CCXT, yfinance et MT5 pour calculer plus de 73 indicateurs stationnaires destinés à XGBoost, LSTM, LightGBM et des agents RL (PPO) suivis sous MLflow.",
    production:
      "Validation croisée walk-forward purgée avec séparation stricte entre le laboratoire de recherche et la passerelle d'exécution asynchrone dédiée.",
    businessImpact:
      "Élimination des biais d'anticipation et standardisation des artefacts de modèles sérialisés avant toute évaluation hors échantillon.",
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
      demoLabel: "Passerelle Exécution",
    },
    featured: true,
  },
  {
    id: "book-rating-prediction",
    title: "Prédiction de Notes & Pipeline RecSys Haute Dimension",
    tagline:
      "Régression et recommandation sur 10 000+ enregistrements avec LightGBM, CatBoost, tuning bayésien Optuna et TreeSHAP.",
    category: "Applied Predictive Modeling",
    liveBadge: "Applied ML / MSE & RMSE",
    metrics: [
      { value: "10 000+", label: "Enregistrements Modélisés" },
      { value: "Optuna", label: "Optimisation Bayésienne" },
      { value: "TreeSHAP", label: "Explicabilité des Scores" },
    ],
    problem:
      "La prédiction de scores et la recommandation sur grands catalogues souffrent de matrices creuses, du problème de démarrage à froid (cold-start) et d'un manque d'interprétabilité.",
    solution:
      "Développement d'un pipeline ML combinant signaux collaboratifs et variables de contenu avec LightGBM, CatBoost et Scikit-learn optimisés par recherche bayésienne Optuna.",
    production:
      "Évaluation rigoureuse sur métriques MSE/RMSE avec vecteurs d'explicabilité TreeSHAP quantifiant la contribution de chaque variable.",
    businessImpact:
      "Amélioration de la robustesse des classements et transparence complète sur les facteurs de notation pour l'aide à la décision.",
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
    title: "Optimisation SNORT IDS & Télémétrie Réseau",
    tagline:
      "Inspection temps réel TCP/IP, UDP et ICMP, règles heuristiques et audits Wireshark/Nessus (Thèse IEEE 30 000 mots).",
    category: "Cybersecurity & Systems",
    liveBadge: "~20% Faux Positifs en Moins",
    metrics: [
      { value: "~20%", label: "Réduction des Faux Positifs" },
      { value: "TCP/UDP/ICMP", label: "Inspection de Paquets" },
      { value: "Thèse BSc", label: "Mémoire IEEE 30 000 mots" },
    ],
    problem:
      "Les sondes réseau génèrent un volume massif d'alertes lorsqu'elles s'appuient sur des signatures génériques, saturant les équipes sécurité.",
    solution:
      "Déploiement et calibrage d'un système de détection d'intrusion SNORT IDS avec écriture de règles heuristiques sur TCP/IP, UDP et ICMP, validées par analyses PCAP Wireshark et scans Nessus.",
    production:
      "Tests menés sur topologies VLAN et routage (GNS3 / Cisco Packet Tracer) sous simulations d'attaques et de scans réseau dans le cadre d'un mémoire IEEE de 30 000 mots.",
    businessImpact:
      "Réduction d'environ 20% des faux positifs tout en conservant la détection des scans furtifs et anomalies de charge utile.",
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
