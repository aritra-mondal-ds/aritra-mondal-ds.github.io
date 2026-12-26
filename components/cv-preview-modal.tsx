"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, FileDown, ExternalLink, FileText, Globe } from "lucide-react";
import { trackEvent } from "@/lib/telemetry";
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
  const [selectedTrack, setSelectedTrack] = useState<CvTrackId>("flagship");
  const [edition, setEdition] = useState<CvEdition>(
    locale === "fr" ? "fr" : "en-france"
  );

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
      const targetTrack = custom.detail?.trackId || "flagship";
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
      ? "Version Française (CDI Cadre · Titre de séjour RECE)"
      : effectiveEdition === "en-global"
        ? "English — Global ATS (No photo, international format)"
        : "English — France (Photo & French Titre de séjour RECE)";

  const editionOptions: { id: CvEdition; label: string }[] =
    selectedTrack === "flagship"
      ? [
          { id: "en-france", label: "EN" },
          { id: "fr", label: "FR" },
        ]
      : [
          { id: "en-france", label: "EN · France" },
          { id: "en-global", label: "EN · Global ATS" },
          { id: "fr", label: "FR" },
        ];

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
        className="fixed inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      />

      {/* Modal Window */}
      <div className="relative z-10 w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-zinc-800 bg-[#0d1117] text-zinc-100 shadow-2xl p-3.5 sm:p-6 flex flex-col h-[88dvh] max-h-[90dvh] sm:h-auto sm:max-h-[92vh] animate-in zoom-in-95 duration-200">
        {/* Header Bar */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 shrink-0">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 id="cv-preview-title" className="text-sm sm:text-lg font-bold text-white leading-tight truncate">
                {isFrUi ? "Aperçu du CV (1 Page A4 — LaTeX ATS)" : "CV Preview (1-Page A4 — ATS LaTeX)"}
              </h2>
              <p className="text-[11px] font-mono text-zinc-400 truncate">
                {editionSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Edition / Language Switch */}
            <div className="inline-flex items-center p-0.5 rounded-lg border border-zinc-800 bg-zinc-900 text-[11px] sm:text-xs font-mono">
              <Globe className="h-3.5 w-3.5 text-zinc-400 mx-1.5 hidden sm:block" />
              {editionOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEdition(opt.id)}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    effectiveEdition === opt.id
                      ? "bg-indigo-600 text-white font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
              aria-label={isFrUi ? "Fermer" : "Close"}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Lightweight Track Selector */}
        <div className="shrink-0 pt-2.5 sm:pt-3 flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {CV_TRACKS.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-semibold"
                      : "bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
                  }`}
                >
                  <span className="sm:hidden">{isFrUi ? track.shortFr : track.shortEn}</span>
                  <span className="hidden sm:inline">{isFrUi ? track.labelFr : track.labelEn}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] font-mono text-zinc-400 truncate">
            {isFrUi ? cvAsset.track.roleHintFr : cvAsset.track.roleHintEn}
          </p>
        </div>

        {/* PDF Viewer Container */}
        <div className="flex-1 min-h-0 sm:flex-none sm:h-[58vh] my-2.5 sm:my-3 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 flex flex-col">
          <iframe
            key={pdfPath}
            src={cvAsset.iframeSrc}
            title={downloadFilename}
            className="w-full h-full flex-1 bg-white"
          />
        </div>

        {/* Footer Actions */}
        <div className="shrink-0 pt-2.5 sm:pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2">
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-zinc-700 hover:bg-zinc-800 text-zinc-200 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-indigo-400" />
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25 transition-all"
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
