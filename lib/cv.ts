export const CV_ASSET_VERSION = "20261129b";

/**
 * Returns versioned CV asset URLs (busting browser/CDN caches after CV updates)
 * and standardized download filenames for the requested language.
 */
export function getCvAsset(locale: "en" | "fr") {
  const isFr = locale === "fr";
  const basePath = isFr ? "/cv-fr.pdf" : "/cv.pdf";
  const href = `${basePath}?v=${CV_ASSET_VERSION}`;

  return {
    href,
    iframeSrc: `${href}#toolbar=0&navpanes=0&view=FitH`,
    filename: isFr
      ? "Aritra_Mondal_Data_Scientist_CV_FR.pdf"
      : "Aritra_Mondal_Data_Scientist_CV_EN.pdf",
  };
}
