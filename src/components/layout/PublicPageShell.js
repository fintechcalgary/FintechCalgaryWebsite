"use client";

import { useEffect } from "react";
import PublicNavbar from "@/components/layout/PublicNavbar";
import Footer from "@/components/layout/Footer";
import { PageArtwork } from "@/components/backgrounds/Artwork";

/**
 * Shared public-page chrome: navbar + main + footer.
 * Optional document.title for client pages that already set it via useEffect.
 */
export default function PublicPageShell({
  children,
  title,
  className = "",
  mainClassName = "flex flex-col min-h-screen",
  showFooter = true,
  showNavbar = true,
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  return (
    <main className={`${mainClassName} ${className}`.trim()}>
      {showNavbar ? <PublicNavbar /> : null}
      <div className="relative flex flex-grow flex-col">
        <PageArtwork />
        {children}
      </div>
      {showFooter ? <Footer /> : null}
    </main>
  );
}
