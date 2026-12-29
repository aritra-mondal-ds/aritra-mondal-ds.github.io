"use client";

import React, { useState, useEffect } from "react";
import { getTelemetrySnapshot, generateTrackedUrl } from "@/lib/telemetry";
import { Activity, ShieldCheck, Copy, Check, X, Terminal, Clock, MapPin } from "lucide-react";

interface LiveTelemetryBadgeProps {
  locale?: "en" | "fr";
  variant?: "hero" | "footer";
}

function formatParisTime(locale: "en" | "fr"): string {
  try {
    const now = new Date();
    const time = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    const tzName =
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        timeZoneName: "short",
      })
        .formatToParts(now)
        .find((p) => p.type === "timeZoneName")?.value || "CET";
    return `${time} ${tzName}`;
  } catch {
    return "CET (Paris)";
  }
}

export function LiveTelemetryBadge({
  locale = "en",
  variant = "footer",
}: LiveTelemetryBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [parisTime, setParisTime] = useState<string>("CET (Paris)");
  const [snapshot, setSnapshot] = useState<ReturnType<typeof getTelemetrySnapshot> | null>(null);
  const [companyInput, setCompanyInput] = useState("");
  const [linkLocale, setLinkLocale] = useState<"en" | "fr">(locale);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setParisTime(formatParisTime(locale));
    const clockInterval = setInterval(() => {
      setParisTime(formatParisTime(locale));
    }, 60_000);
    return () => clearInterval(clockInterval);
  }, [locale]);

  useEffect(() => {
    if (!isOpen && variant === "hero") return;
    setSnapshot(getTelemetrySnapshot(locale));
    const interval = setInterval(() => {
      setSnapshot(getTelemetrySnapshot(locale));
    }, 4000);
    return () => clearInterval(interval);
  }, [locale, isOpen, variant]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyInput.trim()) return;
    setGeneratedLink(generateTrackedUrl(companyInput.trim(), linkLocale));
    setCopiedLink(false);
  };

  const handleCopyLink = async () => {
    try {
      if (navigator?.clipboard?.writeText && generatedLink) {
        await navigator.clipboard.writeText(generatedLink);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // Graceful fallback
    }
  };

  const availabilityText =
    locale === "fr" ? "Disponible immédiatement" : "Available Immediately";

  return (
    <div className="relative inline-block max-w-full">
      {variant === "hero" ? (
        <div className="inline-flex items-center gap-1.5 sm:gap-2.5 max-w-full px-3 py-1.5 rounded-full border border-border/80 bg-card/80 backdrop-blur-md text-[11px] font-mono text-muted-foreground shadow-sm overflow-x-auto scrollbar-none whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 text-foreground font-semibold shrink-0">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
            </span>
            <span>{availabilityText}</span>
          </span>

          <span className="text-border shrink-0" aria-hidden="true">·</span>

          <span className="inline-flex items-center gap-1 shrink-0" title="Europe/Paris">
            <Clock className="h-3 w-3 text-accent shrink-0" />
            <span className="tabular-nums text-foreground/90">{parisTime}</span>
          </span>

          <span className="text-border hidden sm:inline shrink-0" aria-hidden="true">·</span>

          <span className="hidden sm:inline-flex items-center gap-1 shrink-0">
            <MapPin className="h-3 w-3 text-signal shrink-0" />
            <span>France &amp; Europe</span>
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono bg-card/80 hover:bg-card border border-border hover:border-accent/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer shadow-xs"
          title={
            locale === "fr"
              ? "Disponibilité, heure locale et télémétrie de session"
              : "Availability, local time, and session telemetry"
          }
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-70" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
          </span>
          <span className="font-medium tabular-nums">
            {availabilityText} · {parisTime}
          </span>
          <span className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border/60">
            CNIL / RGPD
          </span>
        </button>
      )}

      {/* Popover Card (Footer trigger only) */}
      {variant === "footer" && isOpen && (
        <div className="fixed inset-x-3 bottom-3 sm:inset-auto sm:absolute sm:bottom-full sm:right-0 sm:mb-3 sm:w-96 rounded-2xl border border-border bg-card text-card-foreground p-4 shadow-2xl z-50 text-left animate-panel-expand max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-border/60 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-signal" />
              <h4 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                {locale === "fr" ? "Statut & Télémétrie Session" : "Status & Session Telemetry"}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={locale === "fr" ? "Fermer" : "Close"}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mb-3 p-2.5 rounded-xl bg-muted/60 border border-border/60 text-xs font-mono space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{locale === "fr" ? "Disponibilité" : "Availability"}:</span>
              <span className="text-signal font-semibold">{availabilityText}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{locale === "fr" ? "Heure locale" : "Local time"}:</span>
              <span className="text-foreground tabular-nums">{parisTime}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{locale === "fr" ? "Mobilité" : "Mobility"}:</span>
              <span className="text-foreground">France &amp; Europe</span>
            </div>
          </div>

          {snapshot && (
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{locale === "fr" ? "Identifiant Session" : "Session ID"}:</span>
                <span className="text-foreground font-semibold">{snapshot.sessionId}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{locale === "fr" ? "Entreprise Cible" : "Target Company"}:</span>
                <span className="text-accent font-semibold truncate max-w-[180px]">{snapshot.targetCompany}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{locale === "fr" ? "Temps sur le site" : "Time on Site"}:</span>
                <span className="text-foreground tabular-nums">{snapshot.sessionDuration}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{locale === "fr" ? "Actions enregistrées" : "Actions Recorded"}:</span>
                <span className="text-signal font-semibold tabular-nums">{snapshot.totalActionsRecorded}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{locale === "fr" ? "Défilement de page" : "Scroll Depth"}:</span>
                <span className="text-foreground tabular-nums">{snapshot.scrollDepth}</span>
              </div>

              {snapshot.sectionsViewed.length > 0 && (
                <div className="pt-1">
                  <span className="text-[10px] uppercase text-muted-foreground block mb-1">
                    {locale === "fr" ? "Sections consultées" : "Sections Viewed"}:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {snapshot.sectionsViewed.map((sec) => (
                      <span
                        key={sec}
                        className="px-1.5 py-0.5 text-[10px] rounded bg-accent/10 text-accent border border-accent/20"
                      >
                        #{sec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-2 rounded-lg bg-muted/60 border border-border/50 text-[10px] text-muted-foreground flex items-center gap-1.5 mt-2">
                <ShieldCheck className="h-3.5 w-3.5 text-signal shrink-0" />
                <span>
                  {locale === "fr"
                    ? "Respect de la vie privée : aucun cookie traceur, aucun stockage d'IP personnelle."
                    : "Zero tracking cookies, no personal IP storage. 100% GDPR compliant."}
                </span>
              </div>

              <div className="pt-2.5 mt-2.5 border-t border-border/60">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                    <Terminal className="h-3 w-3 text-accent" />
                    <span>{locale === "fr" ? "Générateur de Lien Candidature" : "Application Link Generator"}</span>
                  </div>
                  <div className="inline-flex rounded border border-border bg-background p-0.5 text-[10px]">
                    <button
                      type="button"
                      onClick={() => setLinkLocale("fr")}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${
                        linkLocale === "fr" ? "bg-accent text-accent-foreground font-bold" : "text-muted-foreground"
                      }`}
                    >
                      FR
                    </button>
                    <button
                      type="button"
                      onClick={() => setLinkLocale("en")}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${
                        linkLocale === "en" ? "bg-accent text-accent-foreground font-bold" : "text-muted-foreground"
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>
                <form onSubmit={handleGenerate} className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder={locale === "fr" ? "Entreprise (ex: Mistral)" : "Company (e.g. Criteo)"}
                    value={companyInput}
                    onChange={(e) => setCompanyInput(e.target.value)}
                    className="flex-1 min-w-0 px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background focus:outline-none focus:ring-1 focus:ring-accent text-foreground"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1.5 rounded-lg bg-accent hover:opacity-90 text-accent-foreground text-xs font-semibold cursor-pointer transition-opacity shrink-0"
                  >
                    {locale === "fr" ? "Générer" : "Generate"}
                  </button>
                </form>

                {generatedLink && (
                  <div className="mt-2 p-2 rounded-lg bg-background border border-border flex items-center justify-between gap-1.5">
                    <span className="text-[10px] truncate select-all text-muted-foreground">
                      {generatedLink}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="p-1 rounded bg-muted hover:bg-muted/80 text-foreground shrink-0 cursor-pointer"
                      aria-label="Copy generated application link"
                      title="Copy URL"
                    >
                      {copiedLink ? (
                        <Check className="h-3 w-3 text-signal" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
