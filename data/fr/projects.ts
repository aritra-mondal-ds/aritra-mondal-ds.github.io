import { Project } from "@/types";

export const projectsDataFr: Project[] = [
  {
    id: "french-security-rag",
    title: "Assistant RAG Sécurité & Conformité (ANSSI / CNIL)",
    tagline:
      "Service RAG hybride conteneurisé (FastAPI, PostgreSQL/pgvector) sur les guides français ANSSI et CNIL : BM25, RRF, cross-encoder reranking et filtrage par refus.",
    category: "GenAI & RAG",
    liveBadge: "GenAI & RAG",
    metrics: [
      { value: "BM25 + Dense", label: "Recherche hybride RRF" },
      { value: "Reranking", label: "Cross-encoder" },
      { value: "Docker", label: "FastAPI + pgvector" },
    ],
    problem:
      "Les guides réglementaires ANSSI et CNIL sont denses et difficiles à interroger proprement : sans ancrage documentaire solide, un LLM risque d'inventer des réponses hors périmètre.",
    solution:
      "Service RAG français conteneurisé avec FastAPI et PostgreSQL/pgvector, combinant recherche lexicale BM25 et embeddings denses par Reciprocal Rank Fusion (RRF), cross-encoder reranking et filtrage de refus anti-hallucination.",
    production:
      "Orchestration locale reproductible via Docker Compose, séparant ingestion, recherche hybride, reranking et garde-fous de refus au sein de services FastAPI.",
    businessImpact:
      "Facilite la recherche traçable dans les référentiels sécurité et conformité français tout en refusant explicitement les questions non couvertes par les sources.",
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
      "Plateforme de recherche découplée ingérant CCXT, yfinance et MT5, calculant 73+ indicateurs alpha mis à l'échelle par volatilité pour XGBoost, LSTM, LightGBM et PPO suivis sous MLflow.",
    category: "Quant ML & Deep RL",
    liveBadge: "Open Source",
    metrics: [
      { value: "73+", label: "Indicateurs alpha" },
      { value: "3 flux", label: "CCXT · yfinance · MT5" },
      { value: "MLflow", label: "XGB · LSTM · LGBM · PPO" },
    ],
    problem:
      "Les scripts de recherche monolithiques mélangent ingestion, calcul d'indicateurs et entraînement, ce qui complique la reproductibilité entre modèles tabulaires et apprentissage par renforcement.",
    solution:
      "Plateforme découplée ingérant les flux CCXT, yfinance et MT5 et calculant 73+ indicateurs alpha ajustés à la volatilité pour XGBoost, LSTM, LightGBM et des agents PPO suivis dans MLflow.",
    production:
      "Séparation nette entre le suivi d'expériences hors ligne sous MLflow et le dépôt dédié à la passerelle d'exécution MT5.",
    businessImpact:
      "Standardise le calcul des variables multi-sources et la comparaison reproductible des modèles supervisés, séquentiels et PPO.",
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
      demoLabel: "Passerelle MT5",
    },
    featured: true,
  },
  {
    id: "autonomous-recruiter-swarm",
    title: "Autonomous Multi-Agent Recruiter Swarm",
    tagline:
      "Pipeline local 4 agents en Python sous Ollama et embeddings locaux pour l'analyse d'écarts ATS et la compilation LaTeX/PDF déterministe sur une page.",
    category: "Agentic AI",
    liveBadge: "IA locale privée",
    metrics: [
      { value: "4 agents", label: "Orchestration Python" },
      { value: "Ollama", label: "Modèles & embeddings locaux" },
      { value: "1 page PDF", label: "Compilation LaTeX" },
    ],
    problem:
      "Adapter des CV et lettres à la main prend du temps et casse facilement la mise en page sur une page, tandis que les outils cloud exposent des données personnelles.",
    solution:
      "Pipeline Python à 4 agents exécuté localement avec Ollama (qwen3.5:9b / qwen2.5:14b / llama3.1:8b et embeddings locaux) pour extraire les mots-clés ATS manquants et compiler des CV et lettres LaTeX/PDF sur une page.",
    production:
      "Exécution locale sous Ollama avec gabarits LaTeX déterministes garantissant des PDF d'une page sans envoi des CV vers des API externes.",
    businessImpact:
      "Conserve la confidentialité totale des candidatures sur le poste local tout en évitant les régressions de mise en page PDF.",
    techStack: ["Python", "Ollama", "Local Embeddings", "LaTeX"],
    links: {},
    featured: true,
  },
  {
    id: "book-rating-prediction",
    title: "Prédiction de notes & pipeline RecSys (Projet DSTI MSc)",
    tagline:
      "Pipeline ML appliqué combinant signaux d'interaction collaboratifs et métadonnées sous LightGBM, CatBoost et Scikit-learn optimisés avec Optuna.",
    category: "Applied ML",
    liveBadge: "Cours DSTI MSc",
    metrics: [
      { value: "3 familles", label: "LightGBM · CatBoost · sklearn" },
      { value: "Optuna", label: "Optimisation bayésienne" },
      { value: "RecSys", label: "Collaboratif + métadonnées" },
    ],
    problem:
      "La prédiction de notes et le classement d'items perdent en qualité lorsque l'on s'appuie uniquement sur des interactions éparses ou des hyperparamètres par défaut.",
    solution:
      "Pipeline ML appliqué associant signaux collaboratifs et métadonnées d'articles au sein d'ensembles gradient boosting (LightGBM, CatBoost, Scikit-learn) réglés par recherche bayésienne Optuna.",
    production:
      "Projet structuré dans le cadre du MSc DSTI afin de comparer de manière reproductible la préparation des variables et les modèles optimisés.",
    businessImpact:
      "Illustre une démarche rigoureuse de fusion de variables et d'optimisation bayésienne pour les cas d'usage de recommandation et de prédiction de notes.",
    techStack: ["Python", "LightGBM", "CatBoost", "Scikit-learn", "Optuna"],
    links: {
      github: "https://github.com/aritra-mondal-ds/BooksRatingPredictionModel",
    },
    featured: true,
  },
  {
    id: "snort-intrusion-detection",
    title: "SNORT Network IDS & Optimisation de télémétrie",
    tagline:
      "Mémoire BSc Northumbria : configuration et réglage heuristique de SNORT IDS en environnement SOHO sur TCP/IP, UDP et ICMP (env. -20% de faux positifs).",
    category: "Cybersecurity & IDS",
    liveBadge: "Mémoire BSc Northumbria",
    metrics: [
      { value: "≈ -20%", label: "Faux positifs" },
      { value: "30 000 mots", label: "Mémoire BSc (Hons)" },
      { value: "SOHO", label: "Wireshark & Nessus" },
    ],
    problem:
      "Les règles de détection par défaut produisent un volume élevé de faux positifs sur un réseau SOHO, noyant les alertes pertinentes.",
    solution:
      "Déploiement et réglage d'un IDS SNORT en environnement SOHO sur les flux TCP/IP, UDP et ICMP, avec écriture de règles heuristiques validées via captures PCAP Wireshark et scans Nessus.",
    production:
      "Protocole, analyses PCAP et comparaison des volumes d'alertes documentés dans un mémoire de 30 000 mots (BSc Hons Computer Security, Northumbria University, Newcastle).",
    businessImpact:
      "Réduction d'environ 20% des faux positifs tout en conservant la visibilité sur les scans réseau et anomalies ciblées.",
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
