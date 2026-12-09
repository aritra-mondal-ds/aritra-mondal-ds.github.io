import { Experience, Education } from "@/types";

export const experiencesDataFr: Experience[] = [
  {
    id: "mercor",
    role: "Contributeur Data & Analytics",
    company: "Mercor",
    location: "Mission freelance à distance",
    period: "Sept. 2026 – Présent",
    type: "Contract",
    summary:
      "Rédaction, résolution et audit de benchmarks data science et systèmes de niveau expert : schémas de données, contraintes techniques, workflows de référence, modes d'échec et grilles d'évaluation.",
    achievements: [
      "Conception de tâches d'évaluation exigeantes en modélisation de séries temporelles, pipelines de données et analytique SQL sous contraintes strictes.",
      "Résolution et validation de projets ML et data en Python et SQL avec vérification des cas limites et reproductibilité.",
    ],
    technologies: ["Python", "SQL", "Séries Temporelles", "Pipelines Data", "Validation", "Git"],
    logoText: "MC",
  },
  {
    id: "proptech-sabbatical",
    role: "Projet Entrepreneurial PropTech (Césure / Sabbatique)",
    company: "Développement Indépendant",
    location: "Inde · Lancement prévu 2027",
    period: "Nov. 2024 – Fév. 2026",
    type: "Contract",
    summary:
      "Période sabbatique planifiée après le MSc (événement familial), mise à profit pour initier et concevoir une plateforme immobilière directe sans intermédiaire dotée d'algorithmes d'appariement.",
    achievements: [
      "Conception d'un moteur d'appariement locataires / propriétaires et de recherche multicritère par algorithmes de data science.",
      "Modélisation relationnelle SQL, logique analytique et développement applicatif full-stack en vue d'un lancement en Inde prévu en 2027.",
    ],
    technologies: ["Python", "SQL", "PostgreSQL", "Appariement Data Science", "Développement Web"],
    logoText: "PT",
  },
  {
    id: "amadeus",
    role: "Data Scientist / Data & Systems Engineer (Alternance)",
    company: "Amadeus France",
    location: "Sophia Antipolis, France (Hybride : Présentiel & Télétravail)",
    period: "Août 2023 – Sept. 2024",
    type: "Apprenticeship",
    summary:
      "Conception et exploitation de pipelines de Machine Learning et d'ETL distribués pour le Revenue Management aérien et la prévision de la demande passagers (Order Business Domain) chez Amadeus.",
    achievements: [
      "Conception de pipelines de prévision de la demande passagers sur clusters distribués AWS EMR (Apache Spark, PySpark, Scala) et data lakes Amazon S3 (Parquet) traitant 300+ attributs PNR et des millions d'enregistrements historiques (depuis 2010).",
      "Réduction vérifiée de 35% de la latence batch ETL en migrant les flux PySpark vers Scala natif et en optimisant les plans Catalyst et le partitionnement mémoire.",
      "Construction de workflows CI/CD automatisés avec Jenkins et Bash (suites de tests, déploiement d'artifacts et monitoring prédictions vs réel), réduisant de 50% les interventions manuelles.",
      "Maintien en condition opérationnelle (MCO), diagnostic d'incidents par analyse de logs et contrôle d'intégrité du data lake.",
    ],
    technologies: [
      "Apache Spark",
      "Scala",
      "PySpark",
      "AWS EMR",
      "AWS S3",
      "Parquet",
      "Jenkins",
      "Bash",
      "Git / Bitbucket",
    ],
    logoText: "1A",
  },
  {
    id: "jungleworks",
    role: "Développeur Logiciel / Android (Stage)",
    company: "Jungleworks",
    location: "100% Télétravail",
    period: "Nov. 2020 – Avr. 2021",
    type: "Internship",
    summary:
      "Développement logiciel natif Android et intégration d'APIs REST asynchrones avec gestion défensive des erreurs et persistance locale hors-ligne.",
    achievements: [
      "Développement de modules Android natifs en Java et Kotlin avec gestion robuste du cycle de vie et des appels réseau.",
      "Intégration d'APIs REST asynchrones couplée à un cache local offline-first SQLite et des tests de régression JUnit.",
    ],
    technologies: ["Java", "Kotlin", "Android SDK", "SQLite", "APIs REST", "JUnit", "Git"],
    logoText: "JW",
  },
];

export const educationDataFr: Education[] = [
  {
    id: "french-fle",
    degree: "Perfectionnement Intensif en Français (FLE — B1/B2)",
    institution: "Le Club des Langues (Bayonne) & France Travail",
    location: "Bayonne / Biarritz, France",
    period: "Mars 2026 – Présent",
    frenchEquivalent: "Compétence Professionnelle Opérationnelle (B1/B2)",
    logoText: "FLE",
    description:
      "Parcours intensif de Français Langue Étrangère : formation socle via France Travail (mars – juil. 2026) suivie d'un perfectionnement actif en communication professionnelle orale et écrite au Club des Langues de Bayonne (nov. 2026 – présent).",
    skillsGained: [
      "Communication Professionnelle en Français (B1/B2)",
      "Collaboration Technique & Agilité en Français",
      "Expérience Multiculturelle (Inde, Singapour, Royaume-Uni, France)",
    ],
  },
  {
    id: "dsti",
    degree: "Applied MSc in Data Science & Artificial Intelligence",
    institution: "Data ScienceTech Institute (DSTI)",
    institutionUrl: "https://www.datasciencetech.institute",
    location: "Sophia Antipolis & Paris, France",
    period: "Oct. 2022 – Oct. 2024 (Diplôme Janv. 2025)",
    honors: "Summa Cum Laude (Major de promotion / First Class — Félicitations du Jury)",
    frenchEquivalent: "Diplôme Grade de Master / Équivalent Bac+5",
    logoText: "DSTI",
    description:
      "Cursus post-grade intensif en anglais réalisé en alternance sur 2 ans, associant enseignements avancés (ML statistique, Deep Learning, NLP/GenAI, architectures cloud, MLOps) et une année en production chez Amadeus France.",
    thesis:
      "Optimisation ETL distribuée Spark/Scala et prévision de la demande aérienne sur AWS EMR — réalisée en alternance chez Amadeus.",
    modules: [
      "Apprentissage Statistique & Inférence Bayésienne",
      "Machine Learning (Supervisé, Non-supervisé, Ensembles)",
      "Deep Learning & Réseaux de Neurones (CNN, RNN, Transformers)",
      "Traitement du Langage (NLP) & Fondamentaux GenAI",
      "Big Data & Calcul Distribué (Apache Spark, PySpark, Scala)",
      "Ingénierie des Données & Pipelines ETL",
      "Architectures Cloud (AWS EMR, S3, EC2, IAM)",
      "MLOps & CI/CD (Docker, Jenkins, Git)",
      "Analyse de Séries Temporelles & Prévision",
      "Bases de Données Graphes & Analyse de Réseaux (Neo4j)",
    ],
    skillsGained: [
      "ETL Distribué Spark / Scala / PySpark",
      "Modélisation Statistique & Séries Temporelles",
      "Ingénierie Cloud AWS & MLOps",
      "Deep Learning, NLP & GenAI",
      "Analyse Graphe (Neo4j — Certifié)",
    ],
  },
  {
    id: "northumbria",
    degree: "BSc (Hons) Computer Security (Sécurité Informatique)",
    institution: "Northumbria University",
    institutionUrl: "https://www.northumbria.ac.uk",
    location: "Newcastle upon Tyne, Royaume-Uni",
    period: "2017 – 2020",
    frenchEquivalent: "Équivalent Bac+3 — Licence d'Informatique (Sécurité des Systèmes)",
    logoText: "NU",
    description:
      "Formation universitaire britannique spécialisée en cybersécurité, réseaux (modèle OSI, TCP/IP, routage/VLAN), pare-feu, internes Linux/UNIX, cryptographie appliquée et détection d'intrusion.",
    thesis:
      "Thèse de recherche (30 000 mots, norme IEEE) : Système de détection d'intrusion SNORT IDS temps réel sur TCP/IP, UDP et ICMP, réduisant les faux positifs d'environ 20% par optimisation heuristique (appuyé par analyses Wireshark PCAP, labs GNS3/Packet Tracer et audits Nessus).",
    modules: [
      "Modèle OSI, TCP/IP, UDP & ICMP",
      "Routage, Switching L2/L3 & VLANs (GNS3 / Packet Tracer)",
      "Détection d'Intrusion (SNORT IDS) & Pare-feu",
      "Audit de Vulnérabilités (Nessus) & Analyse PCAP (Wireshark)",
      "Internes des Systèmes Linux / UNIX",
      "Cryptographie Appliquée & Architecture Défensive",
    ],
    skillsGained: [
      "SNORT IDS & Règles Heuristiques",
      "Télémétrie Réseau TCP/IP & Wireshark",
      "Systèmes Linux / UNIX & Scripting Bash",
      "Réseaux VLAN/Routage & Audits Nessus",
      "Cryptographie Appliquée",
    ],
  },
  {
    id: "mdis",
    degree: "Diploma & Advanced Diploma in Information Technology",
    institution: "Management Development Institute of Singapore (MDIS)",
    institutionUrl: "https://www.mdis.edu.sg",
    location: "Singapour",
    period: "2015 – 2017",
    honors: "Mention Distinction",
    frenchEquivalent: "Équivalent Bac+2 — Titre Supérieur en Informatique",
    logoText: "MDIS",
    description:
      "Double cycle universitaire (Diploma + Advanced Diploma) à Singapour apportant de solides fondations en programmation orientée objet, bases de données relationnelles, matériel PC/serveur, réseaux LAN/VLAN et systèmes d'exploitation (passerelle vers Northumbria BSc).",
    modules: [
      "Programmation Orientée Objet (Java & C++)",
      "Bases de Données Relationnelles & SQL",
      "Architecture Matérielle PC / Serveurs",
      "Réseaux LAN / VLAN & Télécommunications",
      "Systèmes d'Exploitation & Systèmes Distribués",
      "Structures de Données, Algorithmique & Modélisation",
    ],
    skillsGained: [
      "Programmation Orientée Objet (Java, C++)",
      "Bases de Données Relationnelles & SQL",
      "Réseaux LAN / VLAN & Matériel Serveur",
      "Fondamentaux Systèmes d'Exploitation",
    ],
  },
];
