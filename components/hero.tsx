"use client";

import React from "react";
import Image from "next/image";
import { profileData } from "@/data/profile";
import { profileDataFr } from "@/data/fr/profile";
import { uiEn } from "@/data/en/ui";
import { uiFr } from "@/data/fr/ui";
import {
  GraduationCap,
  MapPin,
  ShieldCheck,
  Languages,
  Briefcase,
  ArrowRight,
  FileDown,
  Mail,
  Sparkles,
  Zap,
  Clock,
  Cpu,
  Eye,
} from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { openRecruiterModal } from "./recruiter-fast-track-modal";
import { openCvPreviewModal } from "./cv-preview-modal";
import { RecruiterCompanyBanner } from "./recruiter-company-banner";
import { LiveTelemetryBadge } from "./live-telemetry-badge";
import { trackEvent } from "@/lib/telemetry";
import { getCvAsset } from "@/lib/cv";

interface HeroProps {
  locale?: "en" | "fr";
}

export function Hero({ locale = "en" }: HeroProps) {
  const currentProfile = locale === "fr" ? profileDataFr : profileData;
  const currentUi = locale === "fr" ? uiFr : uiEn;

  const iconMap: Record<string, React.ReactNode> = {
    GraduationCap: <GraduationCap className="h-4 w-4 text-accent" />,
    MapPin: <MapPin className="h-4 w-4 text-signal" />,
    ShieldCheck: <ShieldCheck className="h-4 w-4 text-sky-500" />,
    Languages: <Languages className="h-4 w-4 text-amber-500" />,
    Briefcase: <Briefcase className="h-4 w-4 text-accent" />,
    Clock: <Clock className="h-4 w-4 text-signal" />,
    Cpu: <Cpu className="h-4 w-4 text-accent" />,
    Zap: <Zap className="h-4 w-4 text-signal" />,
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Subtle monochrome-accent ambient glow */}
      <div
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[300px] bg-accent/10 dark:bg-accent/12 blur-[120px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dynamic Personalized Recruiter Greeting Banner (rendered if ?company= or ?ref= present) */}
        <RecruiterCompanyBanner locale={locale} />

        {/* Grounded Availability + Live CET Clock + Mobility Pill */}
        <div className="mb-6 flex flex-wrap items-center gap-2.5">
          <LiveTelemetryBadge locale={locale} variant="hero" />
          <button
            type="button"
            onClick={() => {
              trackEvent("recruiter_modal_open", { source: "hero_availability_pill" }, locale);
              openRecruiterModal();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-signal/35 bg-signal/10 text-foreground text-[11px] font-mono font-semibold hover:bg-signal/20 transition-colors cursor-pointer whitespace-nowrap"
            title={locale === "fr" ? "Ouvrir la fiche recruteur" : "Open recruiter brief"}
          >
            <Zap className="h-3 w-3 text-signal" />
            <span>{locale === "fr" ? "Fiche recruteur" : "Recruiter Brief"}</span>
          </button>
        </div>

        {/* Crisp 2-Column Editorial Split (7 / 5 ratio on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div className="md:col-span-7 space-y-5 order-2 md:order-1">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.025em] text-foreground leading-[1.08]">
              {currentUi.hero.headlinePrefix}{" "}
              <span className="text-accent">{currentUi.hero.headlineGradient}</span>{" "}
              {currentUi.hero.headlineSuffix}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground font-normal leading-[1.6] max-w-2xl">
              {currentProfile.subheadline}
            </p>

            {/* Primary Conversion CTAs — Clean Two-CV Entry Point */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#projects"
                onClick={() =>
                  trackEvent("page_view", { section: "projects", source: "hero_view_projects" }, locale)
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-accent hover:opacity-95 text-accent-foreground shadow-sm transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>{currentUi.hero.viewProjects}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="inline-flex items-center rounded-xl border border-border bg-card shadow-xs overflow-hidden">
                <a
                  href={getCvAsset(locale).href}
                  download={getCvAsset(locale).filename}
                  onClick={() => trackEvent("cv_download", { locale, source: "hero_cta" }, locale)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 font-medium text-sm hover:bg-muted text-foreground transition-colors cursor-pointer"
                >
                  <FileDown className="h-4 w-4 text-accent" />
                  <span>{locale === "fr" ? "CV FR" : "CV EN"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => openCvPreviewModal(locale)}
                  aria-label={locale === "fr" ? "Aperçu et variantes du CV" : "Preview CV & tracks"}
                  title={locale === "fr" ? "Aperçu & formats régionaux" : "Preview & regional formats"}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 border-l border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-accent" />
                  <span>{currentUi.hero.previewCv}</span>
                </button>
              </div>

              <a
                href="#contact"
                onClick={() => trackEvent("contact_click", { source: "hero_get_in_touch" }, locale)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm bg-card hover:bg-muted text-foreground border border-border transition-colors cursor-pointer"
              >
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{currentUi.hero.getInTouch}</span>
              </a>
            </div>

            {/* Quiet Secondary Social Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://github.com/aritra-mondal-ds"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground bg-card/60 hover:bg-muted border border-border/70 transition-colors cursor-pointer"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/aritra-mondal-66702021"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground bg-card/60 hover:bg-muted border border-border/70 transition-colors cursor-pointer"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-500" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  trackEvent("recruiter_modal_open", { source: "hero_secondary_brief" }, locale);
                  openRecruiterModal();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-foreground hover:bg-signal/15 bg-signal/10 border border-signal/30 transition-colors cursor-pointer"
              >
                <Zap className="h-3 w-3 text-signal" />
                <span>{currentUi.recruiterFastTrack.buttonHero}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame (5 cols) */}
          <div className="md:col-span-5 flex md:justify-end order-1 md:order-2">
            <div className="relative w-full max-w-[260px] sm:max-w-[290px] md:max-w-[320px]">
              <div className="relative aspect-square rounded-2xl p-1.5 bg-card border border-border shadow-sm overflow-hidden">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-muted">
                  <Image
                    src="/aritra-mondal.jpg"
                    alt="Aritra Mondal — Data Scientist"
                    width={320}
                    height={320}
                    priority
                    className="object-cover object-top w-full h-full"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[11px] font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5 text-foreground font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                  {currentProfile.name}
                </span>
                <span className="tabular-nums truncate max-w-[60%] text-right">
                  {currentProfile.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recruiter Snapshot Grid (Data-Driven, High-Contrast Hairline Cards) */}
        <div className="mt-10 pt-8 border-t border-border/70">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-3.5 flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>{currentUi.hero.recruiterTitle}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentProfile.recruiterSignals.map((signal, idx) => (
              <div
                key={idx}
                className="relative flex items-start gap-3 p-3.5 rounded-2xl border border-border/80 bg-card/80 shadow-xs min-h-[86px] cursor-default select-text"
              >
                <div className="p-2 rounded-xl bg-muted border border-border/60 shrink-0">
                  {iconMap[signal.icon] || <Sparkles className="h-4 w-4 text-accent" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1.5 mb-0.5">
                    <span className="text-[10px] font-mono text-muted-foreground uppercase truncate">
                      {signal.label}
                    </span>
                    {signal.badge && (
                      <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/70 whitespace-nowrap shrink-0">
                        {signal.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-foreground truncate">
                    {signal.value}
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                    {signal.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
