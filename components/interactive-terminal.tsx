"use client";

import React, { useState, useEffect, useMemo } from "react";
import { profileData } from "@/data/profile";
import { profileDataFr } from "@/data/fr/profile";
import { experiencesData, educationData } from "@/data/experience";
import { experiencesDataFr, educationDataFr } from "@/data/fr/experience";
import { skillCategories, certificationsData } from "@/data/skills";
import { skillCategoriesFr, certificationsDataFr } from "@/data/fr/skills";
import { uiEn } from "@/data/en/ui";
import { uiFr } from "@/data/fr/ui";
import { Terminal, Copy, Check, Play } from "lucide-react";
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

  const isFr = locale === "fr";
  const currentProfile = isFr ? profileDataFr : profileData;
  const currentExperiences = isFr ? experiencesDataFr : experiencesData;
  const currentEducation = isFr ? educationDataFr : educationData;
  const currentSkills = isFr ? skillCategoriesFr : skillCategories;
  const currentCerts = isFr ? certificationsDataFr : certificationsData;
  const currentUi = isFr ? uiFr : uiEn;

  const commandResponses = useMemo<Record<string, object>>(() => {
    const amadeus = currentExperiences.find((e) => e.id === "amadeus");
    const stackByCategory = Object.fromEntries(
      currentSkills.map((cat) => [cat.id, cat.skills.map((s) => s.name)])
    );

    if (isFr) {
      return {
        "curl -s /profile | jq .": {
          candidat: currentProfile.name,
          axe: currentProfile.headline,
          localisation: currentProfile.location,
          mobilite: currentProfile.mobility,
          disponibilite: currentProfile.availability,
          contrats: currentProfile.contractFlexibility,
          autorisation_travail: currentProfile.workAuthorization,
          relocalisation: currentProfile.relocationAuthorization,
          formation_principale: currentProfile.educationLevel,
          contact: {
            email: currentProfile.email,
            telephone: currentProfile.phoneNote,
            linkedin: "linkedin.com/in/aritra-mondal-66702021",
            github: "github.com/aritra-mondal-ds",
          },
        },
        "cat amadeus-metrics.json": {
          entreprise: amadeus?.company ?? "Amadeus",
          poste: amadeus?.role ?? "Data Scientist",
          contrat: amadeus?.typeDetail,
          periode: amadeus?.period,
          lieu: amadeus?.location,
          realisations_verifiees: amadeus?.achievements ?? [],
          stack: amadeus?.technologies ?? [],
        },
        "cat stack.json": {
          ...stackByCategory,
          certifications: currentCerts.map((c) => `${c.name} (${c.dateOrStatus})`),
        },
        "cat education.json": {
          parcours: currentEducation.map((ed) => ({
            diplome: ed.degree,
            etablissement: ed.institution,
            periode: ed.period,
            ...(ed.honors ? { mention: ed.honors } : {}),
            ...(ed.thesis ? { memoire: ed.thesis } : {}),
          })),
        },
        "contact --fast": {
          email: currentProfile.email,
          telephone: currentProfile.phoneNote,
          disponibilite: currentProfile.availability,
          contrats: currentProfile.contractFlexibility,
          localisation: currentProfile.location,
          mobilite: currentProfile.mobility,
          autorisation_travail: currentProfile.workAuthorization,
          fiche_recruteur: "Ouvrir [Fiche recruteur] pour la synthèse et les CV EN / FR",
        },
        "telemetry --live": {
          statut: "ACTIVE (Zéro cookie traceur / local à la session)",
          session: telemetrySnapshot
            ? {
                session_id: telemetrySnapshot.sessionId,
                entreprise_cible: telemetrySnapshot.targetCompany,
                appareil: telemetrySnapshot.device,
                duree: telemetrySnapshot.sessionDuration,
                defilement: telemetrySnapshot.scrollDepth,
                sections_vues: telemetrySnapshot.sectionsViewed,
                evenements: telemetrySnapshot.totalActionsRecorded,
              }
            : { statut: "initialisation..." },
        },
      };
    }

    return {
      "curl -s /profile | jq .": {
        candidate: currentProfile.name,
        focus: currentProfile.headline,
        location: currentProfile.location,
        mobility: currentProfile.mobility,
        availability: currentProfile.availability,
        contracts: currentProfile.contractFlexibility,
        work_authorization: currentProfile.workAuthorization,
        relocation: currentProfile.relocationAuthorization,
        education: currentProfile.educationLevel,
        contact: {
          email: currentProfile.email,
          phone: currentProfile.phoneNote,
          linkedin: "linkedin.com/in/aritra-mondal-66702021",
          github: "github.com/aritra-mondal-ds",
        },
      },
      "cat amadeus-metrics.json": {
        company: amadeus?.company ?? "Amadeus",
        role: amadeus?.role ?? "Data Scientist",
        contract: amadeus?.typeDetail,
        period: amadeus?.period,
        location: amadeus?.location,
        verified_outcomes: amadeus?.achievements ?? [],
        stack: amadeus?.technologies ?? [],
      },
      "cat stack.json": {
        ...stackByCategory,
        certifications: currentCerts.map((c) => `${c.name} (${c.dateOrStatus})`),
      },
      "cat education.json": {
        entries: currentEducation.map((ed) => ({
          degree: ed.degree,
          institution: ed.institution,
          period: ed.period,
          ...(ed.honors ? { honors: ed.honors } : {}),
          ...(ed.thesis ? { thesis: ed.thesis } : {}),
        })),
      },
      "contact --fast": {
        email: currentProfile.email,
        phone: currentProfile.phoneNote,
        availability: currentProfile.availability,
        contracts: currentProfile.contractFlexibility,
        location: currentProfile.location,
        mobility: currentProfile.mobility,
        work_authorization: currentProfile.workAuthorization,
        recruiter_brief: "Open [Recruiter Brief] for summary and EN / FR CV downloads",
      },
      "telemetry --live": {
        status: "ACTIVE (Zero tracking cookies / ephemeral session storage)",
        session: telemetrySnapshot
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
      },
    };
  }, [
    isFr,
    currentProfile,
    currentExperiences,
    currentEducation,
    currentSkills,
    currentCerts,
    telemetrySnapshot,
  ]);

  const currentOutput =
    commandResponses[activeCommand] || commandResponses["curl -s /profile | jq ."];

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
    "cat amadeus-metrics.json",
    "cat stack.json",
    "cat education.json",
    "contact --fast",
    "telemetry --live",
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
                aritra@portfolio: ~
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
            <pre className="text-zinc-200 whitespace-pre-wrap">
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
