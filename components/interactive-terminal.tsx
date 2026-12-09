"use client";

import React, { useState, useEffect } from "react";
import { profileData } from "@/data/profile";
import { profileDataFr } from "@/data/fr/profile";
import { uiEn } from "@/data/en/ui";
import { uiFr } from "@/data/fr/ui";
import { Terminal, Copy, Check, Sparkles, Play } from "lucide-react";
import { getTelemetrySnapshot, trackEvent } from "@/lib/telemetry";

interface InteractiveTerminalProps {
  locale?: "en" | "fr";
}

export function InteractiveTerminal({ locale = "en" }: InteractiveTerminalProps) {
  const [activeCommand, setActiveCommand] = useState<string>("curl -s /profile | jq .");
  const [copied, setCopied] = useState(false);
  const [telemetrySnapshot, setTelemetrySnapshot] = useState<ReturnType<typeof getTelemetrySnapshot> | null>(null);

  useEffect(() => {
    setTelemetrySnapshot(getTelemetrySnapshot(locale));
    const timer = setInterval(() => {
      setTelemetrySnapshot(getTelemetrySnapshot(locale));
    }, 3000);
    return () => clearInterval(timer);
  }, [locale]);

  const currentProfile = locale === "fr" ? profileDataFr : profileData;
  const currentUi = locale === "fr" ? uiFr : uiEn;

  const commandResponsesEn: Record<string, object> = {
    "curl -s /profile | jq .": {
      candidate: currentProfile.name,
      tracks: ["Data Science & AI", "Data Engineering", "Data Analytics", "Cybersecurity & Systems"],
      education: "Applied MSc in DS & AI (DSTI, Oct 2022–Oct 2024, Summa Cum Laude / Rank 1) + BSc (Hons) Computer Security + MDIS (Distinction)",
      location: currentProfile.location,
      work_authorization: "Titre de séjour RECE (Full France & EU Work Rights — No Sponsorship)",
      experience_highlight: "Amadeus France Production ML & Big Data Pipelines (Spark/Scala/AWS)",
      contact: {
        email: currentProfile.email,
        phone: currentProfile.phone,
        linkedin: "linkedin.com/in/aritra-mondal-66702021",
        github: "github.com/aritra-mondal-ds",
      },
      availability: "Immediate (No notice period) — CDI Cadre",
    },
    "cat production-metrics.json": {
      amadeus_etl_speedup: "35% reduction in batch ETL latency (PySpark → native Scala + Catalyst)",
      amadeus_cicd_automation: "50% reduction in manual interventions via Jenkins & Bash CI/CD",
      pnr_dataset_scope: "300+ PNR booking attributes & millions of records on AWS EMR / S3 Parquet",
      rag_anssi_cnil_eval: "hit@5 = 0.78 | MRR = 0.80 | faithfulness = 92% (50 annotated Q&A)",
      time_series_features: "73+ alpha indicators (XGBoost, LSTM, PPO RL) under purged walk-forward CV",
      security_telemetry: "~20% false positive reduction on SNORT IDS across TCP/IP, UDP & ICMP",
      msc_academic_ranking: "Summa Cum Laude (Rank 1 / First Class — Félicitations du Jury)",
    },
    "cat stack.json": {
      ml_and_rl: ["Python", "R", "Scikit-learn", "XGBoost", "LightGBM", "CatBoost", "PyTorch / LSTM", "RL (PPO)", "Optuna", "TreeSHAP"],
      distributed_and_vector: ["Apache Spark", "PySpark", "Scala", "AWS EMR", "Parquet", "DuckDB", "PostgreSQL / pgvector", "Neo4j"],
      genai_and_mlops: ["FastAPI", "Ollama", "Playwright", "Docker Compose", "MLflow", "Jenkins CI/CD", "GitHub Actions", "Bash"],
      security_and_systems: ["SNORT IDS", "Wireshark", "Nessus", "Fortinet NSE 1-3", "TCP/IP / UDP / ICMP", "Java / Kotlin / C++"],
    },
    "contact --fast": {
      email: currentProfile.email,
      phone: currentProfile.phone,
      availability: "IMMEDIATE (No notice period)",
      target_contract: "CDI (Statut Cadre) / Full-Time",
      location: "Biarritz (64200), France (Mobile Paris, Nouvelle-Aquitaine, France-wide & Remote)",
      work_authorization: "Titre de séjour RECE (Full France & EU Rights — No Sponsorship)",
      recruiter_sheet: "Click [Recruiter Sheet ⚡] in navigation for executive summary & 4 track CVs",
    },
    "telemetry --live": {
      status: "ONLINE (Privacy-Preserving / Zero-Cookie CNIL & GDPR Compliant)",
      active_session: telemetrySnapshot
        ? {
            session_id: telemetrySnapshot.sessionId,
            target_company: telemetrySnapshot.targetCompany,
            device: telemetrySnapshot.device,
            duration: telemetrySnapshot.sessionDuration,
            scroll_depth: telemetrySnapshot.scrollDepth,
            sections_viewed: telemetrySnapshot.sectionsViewed,
            events_recorded: telemetrySnapshot.totalActionsRecorded,
          }
        : { status: "initializing..." },
      production_benchmarks: {
        amadeus_spark_latency: "-35% verified reduction (PySpark → Scala)",
        amadeus_cicd_ops: "-50% manual interventions (Jenkins & Bash)",
        rag_faithfulness: "92% faithfulness on ANSSI/CNIL 50-Q&A suite (hit@5=0.78, MRR=0.80)",
      },
      compliance: "100% GDPR / CNIL conformant (no personal IPs stored, no tracking cookies)",
    },
    "track --company <name>": {
      usage: "Generates custom recruiter tracking link for targeted job applications",
      sample_output: "https://aritra-mondal-ds.github.io/?company=TargetCompany&ref=direct-application",
      tracking_features: [
        "Personalized team welcome banner on landing",
        "Company-tagged recruiter intent alerts",
        "Zero-configuration static URL parameter parsing",
      ],
    },
  };

  const commandResponsesFr: Record<string, object> = {
    "curl -s /profile | jq .": {
      candidat: currentProfile.name,
      parcours: ["Data Science & IA", "Data Engineering", "Data Analytics", "Cybersécurité & Systèmes"],
      formation: "Applied MSc DS & IA (DSTI, oct. 2022–oct. 2024, Summa Cum Laude / Major) + BSc (Hons) Computer Security + MDIS (Distinction)",
      localisation: currentProfile.location,
      droit_de_travail: "Titre de séjour RECE (Plein droit France & UE — Sans parrainage)",
      realisation_phare: "Pipelines ML & Big Data en Production chez Amadeus France (Spark/Scala/AWS)",
      contact: {
        email: currentProfile.email,
        telephone: currentProfile.phone,
        linkedin: "linkedin.com/in/aritra-mondal-66702021",
        github: "github.com/aritra-mondal-ds",
      },
      disponibilite: "Immédiate (aucun préavis) — CDI Cadre",
    },
    "cat production-metrics.json": {
      acceleration_etl_amadeus: "-35% de latence batch ETL (PySpark → Scala natif + Catalyst)",
      automatisation_cicd_amadeus: "-50% d'interventions manuelles via CI/CD Jenkins & Bash",
      perimetre_pnr: "300+ attributs PNR et millions d'enregistrements sur AWS EMR / S3 Parquet",
      evaluation_rag_anssi_cnil: "hit@5 = 0,78 | MRR = 0,80 | fidélité = 92% (benchmark 50 Q&R)",
      features_series_temporelles: "73+ indicateurs alpha (XGBoost, LSTM, RL PPO) sous walk-forward CV purgée",
      telemetrie_securite: "~20% de faux positifs en moins sur SNORT IDS (TCP/IP, UDP & ICMP)",
      classement_academique_msc: "Summa Cum Laude (Major de promotion / First Class — Félicitations du Jury)",
    },
    "cat stack.json": {
      ml_et_rl: ["Python", "R", "Scikit-learn", "XGBoost", "LightGBM", "CatBoost", "PyTorch / LSTM", "RL (PPO)", "Optuna", "TreeSHAP"],
      big_data_et_vecteur: ["Apache Spark", "PySpark", "Scala", "AWS EMR", "Parquet", "DuckDB", "PostgreSQL / pgvector", "Neo4j"],
      genai_et_mlops: ["FastAPI", "Ollama", "Playwright", "Docker Compose", "MLflow", "Jenkins CI/CD", "GitHub Actions", "Bash"],
      securite_et_systemes: ["SNORT IDS", "Wireshark", "Nessus", "Fortinet NSE 1-3", "TCP/IP / UDP / ICMP", "Java / Kotlin / C++"],
    },
    "contact --fast": {
      email: currentProfile.email,
      telephone: currentProfile.phone,
      disponibilite: "IMMÉDIATE (Aucun préavis)",
      contrat_cible: "CDI (Statut Cadre) / Freelance",
      mobilite: "Biarritz (64200), France (Mobile Paris, Nouvelle-Aquitaine, France entière & Télétravail)",
      droit_au_travail: "Titre de séjour RECE (Plein droit France & UE — Sans parrainage)",
      fiche_recruteur: "Cliquez sur [Fiche Recruteur ⚡] pour la synthèse complète et les 4 CV spécialisés",
    },
    "telemetry --live": {
      statut: "EN LIGNE (Respect vie privée / Zéro-Cookie CNIL & RGPD)",
      session_en_cours: telemetrySnapshot
        ? {
            session_id: telemetrySnapshot.sessionId,
            entreprise_cible: telemetrySnapshot.targetCompany,
            appareil: telemetrySnapshot.device,
            duree: telemetrySnapshot.sessionDuration,
            defilement: telemetrySnapshot.scrollDepth,
            sections_vues: telemetrySnapshot.sectionsViewed,
            evenements_enregistres: telemetrySnapshot.totalActionsRecorded,
          }
        : { statut: "initialisation..." },
      mesures_production: {
        gain_latence_amadeus: "-35% vérifié (PySpark → Scala)",
        automatisation_cicd: "-50% interventions manuelles (Jenkins & Bash)",
        fidelite_rag: "92% de fidélité sur guides ANSSI/CNIL (hit@5=0,78, MRR=0,80)",
      },
      conformite: "100% conforme RGPD / CNIL (aucune IP personnelle stockée)",
    },
    "track --company <name>": {
      utilisation: "Génère un lien de candidature personnalisé et tracké pour chaque entreprise ciblée",
      exemple: "https://aritra-mondal-ds.github.io/fr/?company=EntrepriseCible&ref=candidature-directe",
      fonctionnalites: [
        "Bannière d'accueil personnalisée pour l'équipe recrutement",
        "Alertes d'intérêt avec tag de l'entreprise",
        "Zéro configuration requise côté serveur",
      ],
    },
  };

  const commandResponses = locale === "fr" ? commandResponsesFr : commandResponsesEn;
  const currentOutput = commandResponses[activeCommand] || commandResponses["curl -s /profile | jq ."];

  const handleCommandSelect = (cmd: string) => {
    setActiveCommand(cmd);
    trackEvent("terminal_command", { command: cmd }, locale);
  };

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(JSON.stringify(currentOutput, null, 2));
        setCopied(true);
        trackEvent("contact_copy", { target: "terminal_output", command: activeCommand }, locale);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback gracefully without unhandled console rejection
    }
  };

  const commands = [
    "curl -s /profile | jq .",
    "cat production-metrics.json",
    "cat stack.json",
    "contact --fast",
    "telemetry --live",
    "track --company <name>",
  ];

  return (
    <section id="terminal" className="py-20 border-t border-border/60 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-500 mb-2">
            <Terminal className="h-3.5 w-3.5" />
            <span>{currentUi.terminal.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {currentUi.terminal.title}
          </h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            {currentUi.terminal.subtitle}
          </p>
        </div>

        {/* Terminal Shell Window */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
          {/* Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs text-zinc-400 font-mono ml-2">
                aritra@production-node: ~
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-all cursor-pointer active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{currentUi.terminal.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{currentUi.terminal.copyJson}</span>
                </>
              )}
            </button>
          </div>

          {/* Command Buttons Strip */}
          <div className="p-3 bg-zinc-900/50 border-b border-zinc-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs text-zinc-400 pl-1">{currentUi.terminal.runLabel}</span>
            {commands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommandSelect(cmd)}
                className={`px-2.5 py-1 rounded text-xs transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                  activeCommand === cmd
                    ? "bg-indigo-600 text-white font-semibold shadow-sm"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white"
                }`}
              >
                <Play className="h-2.5 w-2.5 fill-current" />
                <span>{cmd}</span>
              </button>
            ))}
          </div>

          {/* Terminal Body */}
          <div className="p-5 overflow-x-auto max-h-[380px] leading-relaxed text-zinc-300 scrollbar-thin">
            <div className="flex items-center gap-2 text-indigo-400 mb-2">
              <span className="text-emerald-400">$</span>
              <span>{activeCommand}</span>
            </div>
            <pre className="text-zinc-200">
              {JSON.stringify(currentOutput, null, 2)}
            </pre>
          </div>

          {/* Terminal Footer */}
          <div className="px-4 py-2.5 bg-zinc-900/80 border-t border-zinc-800 text-[11px] text-zinc-400 flex items-center justify-between">
            <span>{currentUi.terminal.sessionLabel}</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
