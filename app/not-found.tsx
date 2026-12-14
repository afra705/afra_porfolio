import type { Metadata } from "next";

import NotFoundContent from "@/components/NotFoundContent";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found — Afra Anjum",
  description: "The page you're looking for doesn't exist or has moved.",
};

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
