"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, FileDown, ExternalLink, FileText, Globe } from "lucide-react";
import { trackEvent } from "@/lib/telemetry";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import {
  CV_TRACKS,
  CvEdition,
  CvTrackId,
  getCvTrackAsset,
} from "@/lib/cv";

export const openCvPreviewModal = (
  preferredLocale?: "en" | "fr",
  trackId: CvTrackId = "flagship",
  edition?: CvEdition
) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-cv-preview", {
        detail: { locale: preferredLocale, trackId, edition },
      })
    );
  }
};

interface CvPreviewModalProps {
  locale?: "en" | "fr";
}

export function CvPreviewModal({ locale = "en" }: CvPreviewModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<CvTrackId>("data-science-ai");
  const [edition, setEdition] = useState<CvEdition>(
    locale === "fr" ? "fr" : "en-france"
  );
  const modalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(modalRef, isOpen);

  useEffect(() => {
    setMounted(true);
    setEdition(locale === "fr" ? "fr" : "en-france");
  }, [locale]);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const custom = e as CustomEvent<{
        locale?: "en" | "fr";
        trackId?: CvTrackId;
        edition?: CvEdition;
      }>;
      const targetLang = custom.detail?.locale || locale;
      const targetTrack = custom.detail?.trackId || "data-science-ai";
      const targetEdition: CvEdition =
        custom.detail?.edition || (targetLang === "fr" ? "fr" : "en-france");
      setSelectedTrack(targetTrack);
      setEdition(targetEdition);
      setIsOpen(true);
      trackEvent(
        "cv_download",
        { locale: targetEdition, track: targetTrack, source: "preview_modal_open" },
        locale
      );
    };
    window.addEventListener("open-cv-preview", handleOpen);
    return () => window.removeEventListener("open-cv-preview", handleOpen);
  }, [locale]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const isFrUi = locale === "fr";
  const effectiveEdition: CvEdition =
    selectedTrack === "flagship" && edition === "en-global"
      ? "en-france"
      : edition;
  const cvAsset = getCvTrackAsset(selectedTrack, effectiveEdition);
  const pdfPath = cvAsset.href;
  const downloadFilename = cvAsset.filename;

  const editionSubtitle =
    effectiveEdition === "fr"
      ? "Français — France (Photo & Titre de séjour RECE)"
      : effectiveEdition === "en-global"
        ? "English — Global ATS (No photo, international format)"
        : "English — France (Photo & French Titre de séjour RECE)";

  const roleTracks = CV_TRACKS.filter((t) => t.id !== "flagship");
  const regionalOptions: { id: CvEdition; label: string }[] = [
    { id: "en-france", label: isFrUi ? "France & Europe (Photo)" : "France & Europe (Photo)" },
    { id: "en-global", label: isFrUi ? "Global ATS (Sans photo)" : "Global ATS (No Photo)" },
    { id: "fr", label: "Français" },
  ];

  const handleSelectRegion = (nextEdition: CvEdition) => {
    if (selectedTrack === "flagship" && nextEdition === "en-global") {
      setSelectedTrack("data-science-ai");
    }
    setEdition(nextEdition);
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-preview-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/75 backdrop-blur-md"
      />

      {/* Modal Window */}
      <div
        ref={modalRef}
        className="relative z-10 w-full max-w-4xl rounded-2xl border border-border bg-card text-card-foreground shadow-2xl p-3.5 sm:p-6 flex flex-col h-[90dvh] max-h-[92dvh] sm:h-auto sm:max-h-[92vh] animate-panel-expand"
      >
        {/* Header Bar */}
        <div className="shrink-0 flex items-start justify-between gap-3 pb-3 border-b border-border">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-accent/15 text-accent border border-accent/30 shrink-0">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="cv-preview-title"
                className="font-display text-sm sm:text-lg font-bold text-foreground leading-tight truncate"
              >
                {isFrUi ? "Aperçu du CV (1 Page A4 — ATS LaTeX)" : "CV Preview (1-Page A4 — ATS LaTeX)"}
              </h2>
              <p className="text-[11px] font-mono text-muted-foreground truncate">
                {editionSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
            aria-label={isFrUi ? "Fermer" : "Close"}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Two Clean Compact Pill Selectors: Role Focus + Regional Format */}
        <div className="shrink-0 pt-3 space-y-2">
          {/* Row 1: Role Focus */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mr-1">
              {isFrUi ? "Poste :" : "Role:"}
            </span>
            {roleTracks.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? "bg-accent text-accent-foreground border-accent font-semibold"
                      : "bg-muted/60 text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  <span className="sm:hidden">{isFrUi ? track.shortFr : track.shortEn}</span>
                  <span className="hidden sm:inline">{isFrUi ? track.labelFr : track.labelEn}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedTrack("flagship")}
              aria-pressed={selectedTrack === "flagship"}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                selectedTrack === "flagship"
                  ? "bg-accent text-accent-foreground border-accent font-semibold"
                  : "bg-muted/60 text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {isFrUi ? "Général" : "Flagship"}
            </button>
          </div>

          {/* Row 2: Regional Format */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground mr-1">
                <Globe className="h-3 w-3" />
                {isFrUi ? "Format :" : "Format:"}
              </span>
              {regionalOptions.map((opt) => {
                const active = effectiveEdition === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectRegion(opt.id)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                      active
                        ? "bg-signal/15 text-foreground border-signal/50 font-semibold"
                        : "bg-muted/60 text-muted-foreground border-border hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="hidden md:block text-[11px] font-mono text-muted-foreground truncate max-w-xs">
              {isFrUi ? cvAsset.track.roleHintFr : cvAsset.track.roleHintEn}
            </p>
          </div>
        </div>

        {/* PDF Viewer Container */}
        <div className="flex-1 min-h-0 sm:flex-none sm:h-[54vh] my-3 rounded-xl overflow-hidden border border-border bg-muted flex flex-col">
          <iframe
            key={pdfPath}
            src={cvAsset.iframeSrc}
            title={downloadFilename}
            className="w-full h-full flex-1 bg-white"
          />
        </div>

        {/* Footer Actions */}
        <div className="shrink-0 pt-2.5 border-t border-border flex flex-wrap items-center justify-between gap-2">
          <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent(
                "cv_download",
                { locale: effectiveEdition, track: selectedTrack, source: "preview_new_tab" },
                locale
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-border bg-card hover:bg-muted text-foreground transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-accent" />
            <span>{isFrUi ? "Ouvrir dans un nouvel onglet" : "Open in New Tab"}</span>
          </a>

          <a
            href={pdfPath}
            download={downloadFilename}
            onClick={() =>
              trackEvent(
                "cv_download",
                { locale: effectiveEdition, track: selectedTrack, source: "preview_download_btn" },
                locale
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-accent hover:opacity-95 text-accent-foreground shadow-sm transition-opacity"
          >
            <FileDown className="h-4 w-4" />
            <span>
              {isFrUi
                ? `Télécharger PDF (${cvAsset.track.shortFr})`
                : `Download PDF (${cvAsset.track.shortEn})`}
            </span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
