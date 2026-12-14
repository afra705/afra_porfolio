import type { Metadata } from "next";
import type { ReactNode } from "react";

import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Afra Anjum — Frontend Developer & Digital Marketer",
  description:
    "Afra Anjum — Frontend Developer and Digital Marketer building modern, responsive digital experiences.",
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
