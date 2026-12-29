"use client";

import React, { useState, useEffect, useCallback } from "react";
import { projectsData } from "@/data/projects";
import { projectsDataFr } from "@/data/fr/projects";
import { uiEn } from "@/data/en/ui";
import { uiFr } from "@/data/fr/ui";
import { ProjectCard } from "./project-card";
import { Rocket } from "lucide-react";
import { PipelineVisualizerModal } from "./pipeline-visualizer-modal";

export type ProjectTrackFilter = "all" | "ds" | "de" | "cyber";

const VALID_TRACKS = new Set<ProjectTrackFilter>(["all", "ds", "de", "cyber"]);

const TRACK_PROJECT_IDS: Record<ProjectTrackFilter, string[] | null> = {
  all: null,
  ds: [
    "french-security-rag",
    "alpha-research-platform",
    "autonomous-recruiter-swarm",
    "book-rating-prediction",
  ],
  de: [
    "french-security-rag",
    "alpha-research-platform",
    "autonomous-recruiter-swarm",
  ],
  cyber: ["french-security-rag", "snort-intrusion-detection"],
};

interface ProjectsSectionProps {
  locale?: "en" | "fr";
}

export function ProjectsSection({ locale = "en" }: ProjectsSectionProps) {
  const currentProjects = locale === "fr" ? projectsDataFr : projectsData;
  const currentUi = locale === "fr" ? uiFr : uiEn;

  const [selectedTrack, setSelectedTrack] = useState<ProjectTrackFilter>("all");

  // Hydrate initial ?track= query param client-side (static export safe)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const paramTrack = (params.get("track") || "").toLowerCase() as ProjectTrackFilter;
    if (VALID_TRACKS.has(paramTrack)) {
      setSelectedTrack(paramTrack);
    }
  }, []);

  const handleSelectTrack = useCallback((track: ProjectTrackFilter) => {
    setSelectedTrack(track);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (track === "all") {
      url.searchParams.delete("track");
    } else {
      url.searchParams.set("track", track);
    }
    const nextSearch = url.searchParams.toString();
    const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ""}${url.hash}`;
    window.history.replaceState(null, "", nextUrl);
    window.dispatchEvent(new CustomEvent("portfolio-url-change"));
  }, []);

  const tracks: { key: ProjectTrackFilter; label: string; count: number }[] = [
    {
      key: "all",
      label: currentUi.projects.domainFilters.all,
      count: currentProjects.length,
    },
    {
      key: "ds",
      label: currentUi.projects.domainFilters.ds,
      count: TRACK_PROJECT_IDS.ds!.length,
    },
    {
      key: "de",
      label: currentUi.projects.domainFilters.de,
      count: TRACK_PROJECT_IDS.de!.length,
    },
    {
      key: "cyber",
      label: currentUi.projects.domainFilters.cyber,
      count: TRACK_PROJECT_IDS.cyber!.length,
    },
  ];

  const allowedIds = TRACK_PROJECT_IDS[selectedTrack];
  const filteredProjects = allowedIds
    ? currentProjects.filter((p) => allowedIds.includes(p.id))
    : currentProjects;

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-border/70 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent mb-2">
              <Rocket className="h-3.5 w-3.5" />
              <span>{currentUi.projects.badge}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-foreground">
              {currentUi.projects.title}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
              {currentUi.projects.subtitle}
            </p>
          </div>

          {/* URL-Shareable Segmented Domain Filter (?track=all|ds|de|cyber) */}
          <div
            role="group"
            aria-label={locale === "fr" ? "Filtrer les projets par domaine" : "Filter projects by domain"}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/80 border border-border overflow-x-auto max-w-full scrollbar-none shrink-0"
          >
            {tracks.map((track) => {
              const active = selectedTrack === track.key;
              return (
                <button
                  key={track.key}
                  type="button"
                  onClick={() => handleSelectTrack(track.key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    active
                      ? "bg-card text-foreground font-semibold shadow-xs border border-border/80"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{track.label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums px-1.5 py-0.2 rounded-full ${
                      active ? "bg-accent/15 text-accent" : "text-muted-foreground/80"
                    }`}
                  >
                    {track.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Verified Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-8 rounded-2xl border border-border bg-card text-center text-sm text-muted-foreground font-mono">
            {currentUi.projects.emptyFilter}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                featuredIndex={idx}
                locale={locale}
              />
            ))}
          </div>
        )}
      </div>

      <PipelineVisualizerModal locale={locale} />
    </section>
  );
}
