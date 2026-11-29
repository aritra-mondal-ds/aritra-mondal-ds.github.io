"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, FileDown, ExternalLink, FileText, Globe } from "lucide-react";
import { trackEvent } from "@/lib/telemetry";

export const openCvPreviewModal = (preferredLocale?: "en" | "fr") => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-cv-preview", { detail: { locale: preferredLocale } })
    );
  }
};

interface CvPreviewModalProps {
  locale?: "en" | "fr";
}

export function CvPreviewModal({ locale = "en" }: CvPreviewModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [cvLang, setCvLang] = useState<"en" | "fr">(locale);

  useEffect(() => {
    setMounted(true);
    setCvLang(locale);
  }, [locale]);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const custom = e as CustomEvent<{ locale?: "en" | "fr" }>;
      const targetLang = custom.detail?.locale || locale;
      setCvLang(targetLang);
      setIsOpen(true);
      trackEvent("cv_download", { locale: targetLang, source: "preview_modal_open" }, targetLang);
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

  const pdfPath = cvLang === "fr" ? "/cv-fr.pdf" : "/cv.pdf";
  const downloadFilename =
    cvLang === "fr"
      ? "Aritra_Mondal_Data_Scientist_CV_FR.pdf"
      : "Aritra_Mondal_Data_Scientist_CV_EN.pdf";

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
      <div className="relative z-10 w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-zinc-800 bg-[#0d1117] text-zinc-100 shadow-2xl p-4 sm:p-6 flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h2 id="cv-preview-title" className="text-base sm:text-lg font-bold text-white leading-tight">
                {locale === "fr" ? "Aperçu du CV (1 Page A4 — LaTeX ATS)" : "CV Preview (1-Page A4 — ATS LaTeX)"}
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                {cvLang === "fr" ? "Version Française (CDI Statut Cadre)" : "English Version (International / Remote & EU)"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Switch EN / FR PDF inside Preview */}
            <div className="inline-flex items-center p-0.5 rounded-lg border border-zinc-800 bg-zinc-900 text-xs font-mono">
              <Globe className="h-3.5 w-3.5 text-zinc-400 mx-1.5" />
              <button
                onClick={() => setCvLang("en")}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  cvLang === "en" ? "bg-indigo-600 text-white font-bold" : "text-zinc-400 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setCvLang("fr")}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  cvLang === "fr" ? "bg-indigo-600 text-white font-bold" : "text-zinc-400 hover:text-white"
                }`}
              >
                FR
              </button>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label={locale === "fr" ? "Fermer" : "Close"}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* PDF Viewer Container */}
        <div className="flex-1 my-4 min-h-[55vh] h-[66vh] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 flex flex-col">
          <iframe
            key={pdfPath}
            src={`${pdfPath}#toolbar=0&navpanes=0&view=FitH`}
            title={downloadFilename}
            className="w-full h-full flex-1 bg-white"
          />
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cv_download", { locale: cvLang, source: "preview_new_tab" }, locale)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-zinc-700 hover:bg-zinc-800 text-zinc-200 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-indigo-400" />
            <span>{locale === "fr" ? "Ouvrir dans un nouvel onglet" : "Open in New Tab"}</span>
          </a>

          <a
            href={pdfPath}
            download={downloadFilename}
            onClick={() => trackEvent("cv_download", { locale: cvLang, source: "preview_download_btn" }, locale)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25 transition-all"
          >
            <FileDown className="h-4 w-4" />
            <span>{locale === "fr" ? `Télécharger PDF (${cvLang.toUpperCase()})` : `Download PDF (${cvLang.toUpperCase()})`}</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
