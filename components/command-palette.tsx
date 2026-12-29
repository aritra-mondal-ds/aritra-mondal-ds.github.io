"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { openRecruiterModal } from "./recruiter-fast-track-modal";
import { openPipelineModal } from "./pipeline-visualizer-modal";
import { openCvPreviewModal } from "./cv-preview-modal";
import { CV_TRACKS, getCvAsset } from "@/lib/cv";
import { profileData } from "@/data/profile";
import { profileDataFr } from "@/data/fr/profile";
import { projectsData } from "@/data/projects";
import { projectsDataFr } from "@/data/fr/projects";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import {
  Search,
  Command,
  Sparkles,
  Zap,
  Layers,
  Briefcase,
  GraduationCap,
  Terminal,
  Mail,
  FileDown,
  Moon,
  Sun,
  Globe,
  Copy,
  Check,
  X,
  Rocket,
  CornerDownLeft,
} from "lucide-react";
import { Github, Linkedin } from "@/components/icons";

export const openCommandPalette = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }
};

interface CommandItem {
  id: string;
  category:
    | "Navigation"
    | "Interactive Tools"
    | "CV Tracks"
    | "Projects"
    | "Quick Actions"
    | "Theme & Language";
  categoryFr:
    | "Navigation"
    | "Outils interactifs"
    | "Variantes CV"
    | "Projets"
    | "Actions rapides"
    | "Thème & langue";
  title: string;
  titleFr: string;
  subtitle: string;
  subtitleFr: string;
  icon: React.ReactNode;
  keywords: string[];
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  locale?: "en" | "fr";
}

export function CommandPalette({ locale = "en" }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  useFocusTrap(dialogRef, isOpen);

  const currentProfile = locale === "fr" ? profileDataFr : profileData;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  const copyToClipboard = async (text: string, label: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedText(label);
        setTimeout(() => {
          setCopiedText(null);
          setIsOpen(false);
        }, 1200);
      }
    } catch {
      // Graceful fallback
    }
  };

  const navigateTo = (hash: string) => {
    setIsOpen(false);
    const target = locale === "fr" ? `/fr/${hash}` : `/${hash}`;
    if (
      (window.location.pathname.startsWith("/fr") && locale === "fr") ||
      (!window.location.pathname.startsWith("/fr") && locale === "en")
    ) {
      window.history.replaceState(null, "", hash);
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: "smooth" });
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      router.push(target);
    }
  };

  const commandItems: CommandItem[] = useMemo(
    () => [
      // ─── Interactive Tools ───
      {
        id: "recruiter-sheet",
        category: "Interactive Tools",
        categoryFr: "Outils interactifs",
        title: "Recruiter Brief (1-Min Summary)",
        titleFr: "Fiche recruteur (1 min)",
        subtitle: "Work auth (RECE France), availability, Amadeus outcomes & ATS/Slack pitch",
        subtitleFr: "Droit au travail (RECE France), disponibilité, Amadeus et synthèse ATS/Slack",
        icon: <Zap className="h-4 w-4 text-emerald-500" />,
        keywords: ["recruiter", "fiche", "hr", "ats", "contract", "cdi", "rece", "brief"],
        action: () => {
          setIsOpen(false);
          openRecruiterModal();
        },
        shortcut: "Brief",
      },
      {
        id: "pipeline-modal",
        category: "Interactive Tools",
        categoryFr: "Outils interactifs",
        title: "Amadeus Spark & Scala Pipeline Visualizer",
        titleFr: "Schéma du pipeline Spark & Scala (Amadeus)",
        subtitle: "AWS EMR & S3, 35% resource optimisation (AWS cost) & 50% manual effort reduction",
        subtitleFr: "AWS EMR & S3, 35% optimisation ressources AWS et -50% effort manuel",
        icon: <Layers className="h-4 w-4 text-indigo-500" />,
        keywords: ["pipeline", "spark", "scala", "architecture", "visualizer", "amadeus", "emr", "aws"],
        action: () => {
          setIsOpen(false);
          openPipelineModal();
        },
      },
      {
        id: "terminal-cli",
        category: "Interactive Tools",
        categoryFr: "Outils interactifs",
        title: "Interactive CLI Summary",
        titleFr: "Résumé CLI interactif",
        subtitle: "Query profile, Amadeus outcomes, stack & education JSON",
        subtitleFr: "Interroger le profil, Amadeus, la stack et les formations en JSON",
        icon: <Terminal className="h-4 w-4 text-amber-500" />,
        keywords: ["terminal", "cli", "curl", "json", "jq", "query"],
        action: () => navigateTo("#terminal"),
      },
      {
        id: "preview-cv-modal",
        category: "Interactive Tools",
        categoryFr: "Outils interactifs",
        title: "Preview CV & Role Variants",
        titleFr: "Aperçu du CV & variantes",
        subtitle: "View and download EN / FR flagship and role-specific PDFs",
        subtitleFr: "Consulter et télécharger les CV PDF EN / FR et variantes métiers",
        icon: <FileDown className="h-4 w-4 text-sky-500" />,
        keywords: ["cv", "resume", "pdf", "preview", "ats", "download", "tracks"],
        action: () => {
          setIsOpen(false);
          openCvPreviewModal(locale);
        },
        shortcut: "PDF",
      },

      // ─── Navigation ───
      {
        id: "nav-projects",
        category: "Navigation",
        categoryFr: "Navigation",
        title: "Go to Projects",
        titleFr: "Aller aux projets",
        subtitle: "RAG (ANSSI/CNIL), Alpha Research, Ollama Swarm, RecSys & SNORT IDS",
        subtitleFr: "RAG (ANSSI/CNIL), Alpha Research, Ollama Swarm, RecSys & SNORT IDS",
        icon: <Rocket className="h-4 w-4 text-indigo-500" />,
        keywords: ["projects", "projets", "work", "portfolio", "code"],
        action: () => navigateTo("#projects"),
      },
      {
        id: "nav-skills",
        category: "Navigation",
        categoryFr: "Navigation",
        title: "Go to Skills & Certifications",
        titleFr: "Aller aux compétences & certifications",
        subtitle: "Spark, Scala, Python, AWS EMR/S3, Fortinet NSE 1-3, CEH v10, Neo4j",
        subtitleFr: "Spark, Scala, Python, AWS EMR/S3, Fortinet NSE 1-3, CEH v10, Neo4j",
        icon: <Layers className="h-4 w-4 text-cyan-500" />,
        keywords: ["skills", "stack", "tools", "competences", "certifications"],
        action: () => navigateTo("#skills"),
      },
      {
        id: "nav-experience",
        category: "Navigation",
        categoryFr: "Navigation",
        title: "Go to Work Experience",
        titleFr: "Aller à l'expérience professionnelle",
        subtitle: "Mercor, Independent PropTech Venture, Amadeus & Jungleworks",
        subtitleFr: "Mercor, Projet PropTech Indépendant, Amadeus & Jungleworks",
        icon: <Briefcase className="h-4 w-4 text-violet-500" />,
        keywords: ["experience", "amadeus", "jungleworks", "mercor", "proptech", "work", "parcours"],
        action: () => navigateTo("#experience"),
      },
      {
        id: "nav-education",
        category: "Navigation",
        categoryFr: "Navigation",
        title: "Go to Education & FLE",
        titleFr: "Aller à la formation & FLE",
        subtitle: "DSTI Applied MSc, Northumbria BSc, MDIS Diplomas & FLE",
        subtitleFr: "Applied MSc DSTI, BSc Northumbria, MDIS & FLE",
        icon: <GraduationCap className="h-4 w-4 text-sky-500" />,
        keywords: ["education", "degrees", "formation", "dsti", "northumbria", "mdis", "fle"],
        action: () => navigateTo("#education"),
      },
      {
        id: "nav-contact",
        category: "Navigation",
        categoryFr: "Navigation",
        title: "Go to Contact",
        titleFr: "Aller au contact",
        subtitle: "Email, click-to-reveal phone, LinkedIn & GitHub",
        subtitleFr: "E-mail, téléphone à afficher, LinkedIn & GitHub",
        icon: <Mail className="h-4 w-4 text-pink-500" />,
        keywords: ["contact", "hire", "recruter", "email", "phone", "entretien"],
        action: () => navigateTo("#contact"),
      },

      // ─── CV Tracks ───
      ...CV_TRACKS.filter((t) => t.id !== "flagship").map((track) => ({
        id: `cv-track-${track.id}`,
        category: "CV Tracks" as const,
        categoryFr: "Variantes CV" as const,
        title: `CV Track: ${track.labelEn}`,
        titleFr: `CV : ${track.labelFr}`,
        subtitle: track.roleHintEn,
        subtitleFr: track.roleHintFr,
        icon: <FileDown className="h-4 w-4 text-emerald-500" />,
        keywords: ["cv", "resume", "track", track.shortEn.toLowerCase(), track.labelEn.toLowerCase()],
        action: () => {
          setIsOpen(false);
          openCvPreviewModal(locale, track.id);
        },
      })),

      // ─── Projects (Pulled Dynamically from data/projects.ts & data/fr/projects.ts) ───
      ...projectsData.map((proj, idx) => {
        const projFr = projectsDataFr[idx] ?? proj;
        return {
          id: `project-${proj.id}`,
          category: "Projects" as const,
          categoryFr: "Projets" as const,
          title: proj.title,
          titleFr: projFr.title,
          subtitle: proj.techStack.join(" · "),
          subtitleFr: projFr.techStack.join(" · "),
          icon: <Sparkles className="h-4 w-4 text-indigo-400" />,
          keywords: [
            proj.id,
            proj.category.toLowerCase(),
            ...proj.techStack.map((t) => t.toLowerCase()),
          ],
          action: () => navigateTo("#projects"),
        };
      }),

      // ─── Quick Actions ───
      {
        id: "action-download-cv",
        category: "Quick Actions",
        categoryFr: "Actions rapides",
        title: "Download Flagship CV (PDF)",
        titleFr: "Télécharger le CV principal (PDF)",
        subtitle: getCvAsset("en").filename,
        subtitleFr: getCvAsset("fr").filename,
        icon: <FileDown className="h-4 w-4 text-indigo-500" />,
        keywords: ["cv", "resume", "pdf", "download", "telecharger"],
        action: () => {
          setIsOpen(false);
          const cv = getCvAsset(locale);
          const link = document.createElement("a");
          link.href = cv.href;
          link.download = cv.filename;
          link.click();
        },
        shortcut: "CV",
      },
      {
        id: "action-copy-email",
        category: "Quick Actions",
        categoryFr: "Actions rapides",
        title: `Copy Email (${currentProfile.email})`,
        titleFr: `Copier l'e-mail (${currentProfile.email})`,
        subtitle: "Primary contact channel",
        subtitleFr: "Canal de contact principal",
        icon:
          copiedText === "email" ? (
            <Check className="h-4 w-4 text-emerald-500" />
          ) : (
            <Copy className="h-4 w-4 text-indigo-400" />
          ),
        keywords: ["email", "copy", "copier", "mail", "contact"],
        action: () => copyToClipboard(currentProfile.email, "email"),
      },
      {
        id: "action-linkedin",
        category: "Quick Actions",
        categoryFr: "Actions rapides",
        title: "Open LinkedIn Profile",
        titleFr: "Ouvrir LinkedIn",
        subtitle: "linkedin.com/in/aritra-mondal-66702021",
        subtitleFr: "linkedin.com/in/aritra-mondal-66702021",
        icon: <Linkedin className="h-4 w-4 text-sky-500" />,
        keywords: ["linkedin", "social", "profile"],
        action: () => {
          setIsOpen(false);
          window.open("https://www.linkedin.com/in/aritra-mondal-66702021", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-github",
        category: "Quick Actions",
        categoryFr: "Actions rapides",
        title: "Open GitHub Profile",
        titleFr: "Ouvrir GitHub",
        subtitle: "github.com/aritra-mondal-ds",
        subtitleFr: "github.com/aritra-mondal-ds",
        icon: <Github className="h-4 w-4 text-muted-foreground" />,
        keywords: ["github", "git", "code", "repos"],
        action: () => {
          setIsOpen(false);
          window.open("https://github.com/aritra-mondal-ds", "_blank", "noopener,noreferrer");
        },
      },

      // ─── Theme & Language (Preserves Deep-Link Hash) ───
      {
        id: "toggle-language",
        category: "Theme & Language",
        categoryFr: "Thème & langue",
        title: locale === "fr" ? "Switch to English" : "Passer en Français",
        titleFr: locale === "fr" ? "Switch to English" : "Passer en Français",
        subtitle:
          locale === "fr"
            ? "Preserves the current section anchor"
            : "Conserve l'ancre de section courante",
        subtitleFr:
          locale === "fr"
            ? "Preserves the current section anchor"
            : "Conserve l'ancre de section courante",
        icon: <Globe className="h-4 w-4 text-indigo-400" />,
        keywords: ["language", "langue", "french", "english", "traduire", "switch"],
        action: () => {
          setIsOpen(false);
          const hash = typeof window !== "undefined" ? window.location.hash : "";
          const search = typeof window !== "undefined" ? window.location.search : "";
          router.push(locale === "fr" ? `/${search}${hash}` : `/fr/${search}${hash}`);
        },
        shortcut: locale === "fr" ? "EN" : "FR",
      },
      {
        id: "toggle-theme",
        category: "Theme & Language",
        categoryFr: "Thème & langue",
        title: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        titleFr: theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre",
        subtitle: theme === "dark" ? "Light appearance" : "Dark appearance",
        subtitleFr: theme === "dark" ? "Thème clair" : "Thème sombre",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-400" />
          ),
        keywords: ["theme", "dark", "light", "sombre", "clair", "mode"],
        action: () => {
          setTheme(theme === "dark" ? "light" : "dark");
          setIsOpen(false);
        },
      },
    ],
    [locale, currentProfile, theme, setTheme, router, copiedText]
  );

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commandItems;
    const cleanQuery = query.toLowerCase().trim();

    return commandItems.filter((item) => {
      const matchTitle = (locale === "fr" ? item.titleFr : item.title)
        .toLowerCase()
        .includes(cleanQuery);
      const matchSub = (locale === "fr" ? item.subtitleFr : item.subtitle)
        .toLowerCase()
        .includes(cleanQuery);
      const matchCategory = (locale === "fr" ? item.categoryFr : item.category)
        .toLowerCase()
        .includes(cleanQuery);
      const matchKeywords = item.keywords.some((kw) =>
        kw.toLowerCase().includes(cleanQuery)
      );

      return matchTitle || matchSub || matchCategory || matchKeywords;
    });
  }, [query, commandItems, locale]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length)
      );
    } else if (e.key === "Enter" && filteredCommands.length > 0) {
      e.preventDefault();
      filteredCommands[selectedIndex]?.action();
    }
  };

  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector(
        `[data-index="${selectedIndex}"]`
      ) as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === "fr" ? "Palette de commandes" : "Command Palette"}
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto"
    >
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/70 dark:bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      />

      <div
        ref={dialogRef}
        onKeyDown={handleKeyDown}
        className="relative w-full max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0f141c] text-zinc-900 dark:text-zinc-100 shadow-2xl overflow-hidden animate-panel-expand flex flex-col my-4 z-10"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60">
          <Search className="h-5 w-5 text-indigo-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "fr"
                ? "Rechercher (ex : projects, spark, amadeus, cv)..."
                : "Search (e.g. projects, spark, amadeus, cv)..."
            }
            className="flex-1 bg-transparent text-sm sm:text-base outline-none placeholder:text-muted-foreground font-sans text-zinc-900 dark:text-zinc-100"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[11px] font-mono rounded bg-muted border border-border text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div ref={listRef} className="max-h-[380px] overflow-y-auto p-2 scrollbar-thin">
          {filteredCommands.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground font-mono">
              <Command className="h-8 w-8 mx-auto mb-3 opacity-40" />
              <p>
                {locale === "fr"
                  ? "Aucune commande trouvée."
                  : "No matching commands found."}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredCommands.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                const title = locale === "fr" ? item.titleFr : item.title;
                const subtitle = locale === "fr" ? item.subtitleFr : item.subtitle;
                const category = locale === "fr" ? item.categoryFr : item.category;

                return (
                  <div
                    key={item.id}
                    data-index={idx}
                    onClick={() => item.action()}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "hover:bg-zinc-100 dark:hover:bg-zinc-800/70 text-zinc-800 dark:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`p-2 rounded-lg border shrink-0 transition-colors ${
                          isSelected
                            ? "bg-white/10 border-white/20 text-white"
                            : "bg-zinc-100 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700/80 text-foreground"
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-xs sm:text-sm truncate">
                            {title}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.2 rounded border shrink-0 ${
                              isSelected
                                ? "bg-white/15 text-white/90 border-white/20"
                                : "bg-zinc-100 dark:bg-zinc-800 text-muted-foreground border-zinc-200 dark:border-zinc-700"
                            }`}
                          >
                            {category}
                          </span>
                        </div>
                        <p
                          className={`text-xs truncate mt-0.5 ${
                            isSelected ? "text-white/80" : "text-muted-foreground"
                          }`}
                        >
                          {subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-3">
                      {item.shortcut && (
                        <span
                          className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                            isSelected
                              ? "bg-white/20 text-white border-white/30"
                              : "bg-muted text-muted-foreground border-border"
                          }`}
                        >
                          {item.shortcut}
                        </span>
                      )}
                      <CornerDownLeft
                        className={`h-3.5 w-3.5 transition-opacity ${
                          isSelected ? "opacity-100 text-white" : "opacity-0"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border">↓</kbd>
              <span>{locale === "fr" ? "Naviguer" : "Navigate"}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border">↵</kbd>
              <span>{locale === "fr" ? "Sélectionner" : "Select"}</span>
            </span>
          </div>

          <span className="text-muted-foreground">⌘K</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
