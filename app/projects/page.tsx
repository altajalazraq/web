import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ProjectGrid from "@/components/ProjectGrid";
import CtaBand from "@/components/CtaBand";
import { projects, projectSectors } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Building, fit-out and infrastructure projects delivered by TAGCO in Riyadh and across Saudi Arabia.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        tag="Projects"
        title="Work we've built and are building"
        intro="Government, commercial, residential and industrial projects across Riyadh. Projects marked Sample are layout placeholders until real TAGCO projects are added."
      />
      <section className="section">
        <div className="container-site">
          <ProjectGrid projects={projects} sectors={projectSectors} />
        </div>
      </section>
      <CtaBand title="Planning something similar?" />
    </>
  );
}
