import { Experience, Education } from "@/types";

export const experiencesData: Experience[] = [
  {
    id: "mercor",
    role: "Data & Analytics Contributor",
    company: "Mercor",
    location: "Remote Freelance",
    period: "Sep 2026 – Present",
    type: "Contract",
    summary:
      "Authoring, solving, and auditing expert-level data science and infrastructure benchmarks: data schemas, engineering constraints, reference workflows, failure modes, and automated grading rubrics.",
    achievements: [
      "Authored rigorous evaluation tasks spanning data pipelines, time-series modeling, SQL analytics, and edge-case failure modes.",
      "Solved and validated production ML and data engineering tasks in Python and SQL under strict constraint, latency, and rubric checks.",
    ],
    technologies: ["Python", "SQL", "Time-Series", "Data Pipelines", "Validation", "Git"],
    logoText: "MC",
  },
  {
    id: "proptech-sabbatical",
    role: "PropTech Entrepreneurial Project (Sabbatical Abroad)",
    company: "Independent Development",
    location: "India · Scheduled 2027 Launch",
    period: "Nov 2024 – Feb 2026",
    type: "Contract",
    summary:
      "Planned post-MSc sabbatical abroad (family milestone), during which I initiated and architected a direct landlord-tenant real estate platform backed by data-driven matching algorithms.",
    achievements: [
      "Designed a two-sided tenant-landlord affinity matching engine and multi-criteria search indexing to connect parties directly without brokerage middlemen.",
      "Engineered normalized relational database schemas, analytics logic, and custom full-stack web application modules targeting a 2027 India launch.",
    ],
    technologies: ["Python", "SQL", "PostgreSQL", "Matching Algorithms", "Web Development"],
    logoText: "PT",
  },
  {
    id: "amadeus",
    role: "Data Scientist / Data & Systems Engineer (Apprentice)",
    company: "Amadeus France",
    location: "Sophia Antipolis, France (Hybrid: On-site & Remote)",
    period: "Aug 2023 – Sep 2024",
    type: "Apprenticeship",
    summary:
      "Engineered and operated scalable passenger demand forecasting and distributed ETL pipelines in the Order Business Domain / Airline Revenue Management at Amadeus France.",
    achievements: [
      "Engineered end-to-end passenger demand forecasting pipelines on distributed AWS EMR (Apache Spark, PySpark, Scala) clusters and Amazon S3 Parquet lakes spanning 300+ PNR booking attributes and millions of historical records (history to 2010).",
      "Accelerated distributed batch ETL latency by a verified 35% by migrating legacy PySpark workflows to compiled Scala and optimizing Catalyst execution plans and memory partitioning.",
      "Built automated CI/CD workflows with Jenkins and Bash (automated test suites, artifact deployments, and prediction-vs-actuals monitoring), cutting manual operational interventions by 50%.",
      "Maintained production MCO SLAs, performed log-based root-cause diagnostics, and validated downstream feature lake integrity across hybrid agile sprints.",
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
    role: "Software / Android Developer (Intern)",
    company: "Jungleworks",
    location: "100% Remote",
    period: "Nov 2020 – Apr 2021",
    type: "Internship",
    summary:
      "Built native mobile client software and asynchronous backend REST API integrations with an emphasis on defensive error handling and offline-first local persistence.",
    achievements: [
      "Developed modular native Android applications in Java and Kotlin with defensive lifecycle and network state management.",
      "Integrated asynchronous REST APIs backed by offline-first SQLite caching and JUnit regression test suites.",
    ],
    technologies: ["Java", "Kotlin", "Android SDK", "SQLite", "REST APIs", "JUnit", "Git"],
    logoText: "JW",
  },
];

export const educationData: Education[] = [
  {
    id: "french-fle",
    degree: "Intensive French Language Upskilling (FLE — B1/B2)",
    institution: "Le Club des Langues (Bayonne) & France Travail",
    location: "Bayonne / Biarritz, France",
    period: "Mar 2026 – Present",
    frenchEquivalent: "Operational Professional French (B1/B2)",
    logoText: "FLE",
    description:
      "Intensive French as a Foreign Language (FLE) track: completed full-time foundational training via France Travail (Mar – Jul 2026) followed by ongoing operational B1/B2 oral & written fluency coaching at Le Club des Langues, Bayonne (Nov 2026 – Present).",
    skillsGained: [
      "Professional French Communication (B1/B2)",
      "Technical & Agile Team Syncs in French",
      "Cross-Cultural Mobility (India, Singapore, UK, France)",
    ],
  },
  {
    id: "dsti",
    degree: "Applied MSc in Data Science & Artificial Intelligence",
    institution: "Data ScienceTech Institute (DSTI)",
    institutionUrl: "https://www.datasciencetech.institute",
    location: "Sophia Antipolis & Paris, France",
    period: "Oct 2022 – Oct 2024 (Diploma Jan 2025)",
    honors: "Summa Cum Laude (Rank 1 / First Class — Félicitations du Jury)",
    frenchEquivalent: "Diplôme Grade de Master / Bac+5 Équivalent",
    logoText: "DSTI",
    description:
      "Intensive applied postgraduate degree delivered in English as a 2-year alternance (apprenticeship) program combining advanced statistical ML, Deep Learning, NLP/GenAI, and cloud engineering coursework with a full year in production at Amadeus France.",
    thesis:
      "Distributed Spark/Scala ETL optimization and airline passenger demand forecasting on AWS EMR — engineered in production at Amadeus during the apprenticeship track.",
    modules: [
      "Statistical Learning & Bayesian Inference",
      "Supervised, Unsupervised & Ensemble Machine Learning",
      "Deep Learning & Neural Networks (CNNs, RNNs, Transformers)",
      "Natural Language Processing (NLP) & GenAI Foundations",
      "Big Data & Distributed Computing (Apache Spark, PySpark, Scala)",
      "Data Engineering & ETL Architecture",
      "Cloud Architectures (AWS EMR, S3, EC2, IAM)",
      "MLOps & CI/CD Pipelines (Docker, Jenkins, Git)",
      "Time-Series Analysis & Forecasting",
      "Graph Databases & Analytics (Neo4j)",
    ],
    skillsGained: [
      "Distributed Spark / Scala / PySpark ETL",
      "Statistical Modeling & Time-Series Forecasting",
      "AWS Cloud Data Engineering & MLOps",
      "Deep Learning, NLP & GenAI",
      "Graph Analytics (Neo4j Certified)",
    ],
  },
  {
    id: "northumbria",
    degree: "BSc (Hons) Computer Security",
    institution: "Northumbria University",
    institutionUrl: "https://www.northumbria.ac.uk",
    location: "Newcastle upon Tyne, United Kingdom",
    period: "2017 – 2020",
    frenchEquivalent: "Bac+3 Équivalent — Licence en Sécurité Informatique",
    logoText: "NU",
    description:
      "Three-year undergraduate honours curriculum covering computer networking, OSI layers, TCP/IP security, routing & VLANs, firewalls, Linux/UNIX internals, applied cryptography, and intrusion detection.",
    thesis:
      "30,000-word IEEE-standard research thesis: Real-time SNORT Network Intrusion Detection System (IDS) across TCP/IP, UDP, and ICMP protocols, cutting false positives by ~20% via heuristic rule optimization (supported by Wireshark PCAP analysis, GNS3/Packet Tracer labs, and Nessus audits).",
    modules: [
      "OSI Model, TCP/IP, UDP & ICMP Network Security",
      "Routing, L2/L3 Switching & VLANs (GNS3 / Packet Tracer)",
      "Intrusion Detection Systems (SNORT IDS) & Firewalls",
      "Vulnerability Auditing (Nessus) & Packet Inspection (Wireshark)",
      "Linux / UNIX Operating Systems Internals",
      "Applied Cryptography & Network Defense",
    ],
    skillsGained: [
      "SNORT IDS & Heuristic Rule Tuning",
      "TCP/IP Packet Telemetry & Wireshark PCAPs",
      "Linux / UNIX Systems & Bash Scripting",
      "Network Routing, VLANs & Nessus Audits",
      "Applied Cryptography",
    ],
  },
  {
    id: "mdis",
    degree: "Diploma & Advanced Diploma in Information Technology",
    institution: "Management Development Institute of Singapore (MDIS)",
    institutionUrl: "https://www.mdis.edu.sg",
    location: "Singapore",
    period: "2015 – 2017",
    honors: "Distinction",
    frenchEquivalent: "Bac+2 Équivalent — Titre Supérieur en Informatique",
    logoText: "MDIS",
    description:
      "Two-stage computing qualification (Diploma + Advanced Diploma) in Singapore building strong foundations in object-oriented programming, relational databases, PC/server hardware, LAN/VLAN networking, and operating systems; served as direct articulation into Northumbria BSc (Hons).",
    modules: [
      "Object-Oriented Programming (Java & C++)",
      "Relational Databases & SQL",
      "Computer Architecture, PC & Server Hardware",
      "LAN / VLAN Networking & Telecommunications",
      "Operating Systems & Distributed Systems",
      "Data Structures, Algorithms & System Modeling",
    ],
    skillsGained: [
      "Object-Oriented Programming (Java, C++)",
      "Relational Databases & SQL",
      "LAN / VLAN Networking & Server Hardware",
      "Operating Systems Fundamentals",
    ],
  },
];
