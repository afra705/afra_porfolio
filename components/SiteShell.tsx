import type { ReactNode } from "react";

import AuroraBackground from "@/components/AuroraBackground";
import CursorGlow from "@/components/CursorGlow";
import Footer from "@/components/Footer";
import HashScroller from "@/components/HashScroller";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTopOnRoute from "@/components/ScrollToTopOnRoute";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="grain relative">
      <AuroraBackground />
      <CursorGlow />
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollToTopOnRoute />
      <Navbar />
      <main id="main" className="relative z-10">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <HashScroller />
    </div>
  );
}
