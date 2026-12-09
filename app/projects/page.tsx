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
        image="/banners/projects.jpg"
        tag="Projects"
        title="Work we've delivered"
        intro="Civil, structural, fit-out and renovation works for Saudi Aramco facilities, King Khalid International Airport and private clients in Riyadh and Dhahran."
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
