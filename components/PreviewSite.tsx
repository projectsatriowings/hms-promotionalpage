"use client";

import { useEffect, useRef } from "react";
import { PREVIEW_HTML, PREVIEW_SCRIPT } from "./preview-content";

/**
 * Renders the approved preview page (home + pricing) exactly as approved.
 * The preview script wires up tabs, screens gallery, pricing plans and
 * the demo form (which POSTs to /api/enquiry). Icons use the inline SVG
 * fallback in the script, so they show even if a CDN is blocked.
 */
export default function PreviewSite({
  initialPage = "home",
}: {
  initialPage?: "home" | "pricing";
}) {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const extra =
      initialPage === "pricing" ? "\nshowPage('pricing');" : "";
    // The preview script is our own bundled code (see preview-content.ts).
    new Function(PREVIEW_SCRIPT + extra)();
  }, [initialPage]);

  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: PREVIEW_HTML }} />;
}
