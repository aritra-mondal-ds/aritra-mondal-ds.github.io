"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Project } from "@/types";
import { uiEn } from "@/data/en/ui";
import { uiFr } from "@/data/fr/ui";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import {
  ExternalLink,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Server,
  ChevronRight,
  X,
} from "lucide-react";
import { Github } from "@/components/icons";

interface ProjectCardProps {
  project: Project;
  featuredIndex?: number;
  locale?: "en" | "fr";
}

export function ProjectCard({ project, locale = "en" }: ProjectCardProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const currentUi = locale === "fr" ? uiFr : uiEn;

  useEffect(() => {
    setMounted(true);
  }, []);

  useFocusTrap(drawerRef, drawerOpen);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <article className="group relative rounded-2xl border border-border bg-card shadow-xs hover:border-accent/40 transition-colors duration-200 flex flex-col justify-between overflow-hidden cursor-default select-text">
        {/* Top Header & Badges */}
        <div className="p-6 sm:p-7 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border/80">
              {currentUi.projects.categories[project.category] || project.category}
            </span>
            {project.liveBadge && (
              <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/25 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {project.liveBadge}
              </span>
            )}
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            {project.tagline}
          </p>

          {/* Highlight Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 my-5 p-3 rounded-xl bg-muted/70 border border-border/70">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="text-center">
                <div className="text-sm sm:text-base font-mono font-bold text-foreground tabular-nums">
                  {metric.value}
                </div>
                <div className="text-[10px] sm:text-[11px] text-muted-foreground leading-tight mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Concise Scannable Problem -> Solution Summary */}
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <div className="p-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
                <AlertCircle className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="font-semibold text-foreground">
                  {currentUi.projects.problemLabel}:{" "}
                </span>
                <span className="text-muted-foreground">{project.problem}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="p-1 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                <Lightbulb className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="font-semibold text-foreground">
                  {currentUi.projects.solutionLabel}:{" "}
                </span>
                <span className="text-muted-foreground">{project.solution}</span>
              </div>
            </div>
          </div>

          {/* Trigger for Slide-Over Technical Deep-Dive Drawer */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-accent/30 bg-accent/10 hover:bg-accent/15 text-accent text-xs font-mono font-semibold transition-colors cursor-pointer"
          >
            <span>{currentUi.projects.detailsButton}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Tech Stack & Links Footer */}
        <div className="p-6 sm:p-7 pt-4 bg-muted/40 border-t border-border/70">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-card border border-border/80 text-foreground font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2.5">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-medium text-foreground transition-colors cursor-pointer"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{currentUi.projects.sourceCode}</span>
                </a>
              )}

              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-accent/30 bg-accent/10 hover:bg-accent/20 text-accent text-xs font-semibold transition-colors cursor-pointer"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{project.links.demoLabel || currentUi.projects.interactive}</span>
                </a>
              )}
            </div>

            <span className="text-[11px] font-mono text-muted-foreground">
              {currentUi.projects.provenLabel}
            </span>
          </div>
        </div>
      </article>

      {/* Slide-Over Technical Deep-Dive Drawer */}
      {drawerOpen &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-drawer-title-${project.id}`}
            className="fixed inset-0 z-[9998] flex justify-end"
          >
            <div
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <div
              ref={drawerRef}
              className="relative z-10 w-full max-w-lg h-full bg-card text-card-foreground border-l border-border shadow-2xl flex flex-col animate-drawer-in"
            >
              {/* Drawer Header */}
              <div className="shrink-0 flex items-start justify-between gap-4 p-6 border-b border-border">
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold">
                    {currentUi.projects.drawerTitle} ·{" "}
                    {currentUi.projects.categories[project.category] || project.category}
                  </span>
                  <h2
                    id={`project-drawer-title-${project.id}`}
                    className="font-display text-xl sm:text-2xl font-bold text-foreground mt-1 leading-snug"
                  >
                    {project.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={currentUi.projects.drawerClose}
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.tagline}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-muted/70 border border-border/80">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-base font-mono font-bold text-foreground tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Problem -> Solution -> Setup -> Outcome */}
                <div className="space-y-4 text-sm">
                  <div className="p-4 rounded-2xl border border-border/80 bg-muted/30">
                    <div className="flex items-center gap-2 font-semibold text-foreground mb-1.5">
                      <AlertCircle className="h-4 w-4 text-amber-500" />
                      <span>{currentUi.projects.problemLabel}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                      {project.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl border border-border/80 bg-muted/30">
                    <div className="flex items-center gap-2 font-semibold text-foreground mb-1.5">
                      <Lightbulb className="h-4 w-4 text-accent" />
                      <span>{currentUi.projects.solutionLabel}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                      {project.solution}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl border border-border/80 bg-muted/30">
                    <div className="flex items-center gap-2 font-semibold text-foreground mb-1.5">
                      <Server className="h-4 w-4 text-sky-500" />
                      <span>{currentUi.projects.productionLabel}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                      {project.production}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl border border-signal/30 bg-signal/10">
                    <div className="flex items-center gap-2 font-semibold text-foreground mb-1.5">
                      <TrendingUp className="h-4 w-4 text-signal" />
                      <span>{currentUi.projects.impactLabel}</span>
                    </div>
                    <p className="text-foreground leading-relaxed text-xs sm:text-sm font-medium">
                      {project.businessImpact}
                    </p>
                  </div>
                </div>

                {/* Verified Stack */}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block mb-2">
                    {currentUi.projects.provenLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-muted border border-border text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="shrink-0 p-5 border-t border-border bg-muted/30 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-medium text-foreground transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{currentUi.projects.sourceCode}</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-accent/30 bg-accent/10 hover:bg-accent/20 text-accent text-xs font-semibold transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{project.links.demoLabel || currentUi.projects.interactive}</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-2 rounded-xl bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {currentUi.projects.drawerClose}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
