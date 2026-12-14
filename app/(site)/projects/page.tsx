import type { Metadata } from "next";

import ProjectsArchive from "@/components/ProjectsArchive";

export const metadata: Metadata = {
  title: "All Projects — Afra Anjum",
  description:
    "Deployed experiments, client work and full-stack builds by Afra Anjum. Filter by discipline or search by technology.",
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
