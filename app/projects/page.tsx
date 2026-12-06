import type { Metadata } from "next";
import { CtaBand } from "../_components/cta-band";
import { PageHeader } from "../_components/page-header";
import { Reveal } from "../_components/reveal";
import { projectsIntro } from "../_components/work";
import { listedProjects } from "../_data/projects";
import { ProjectGrid } from "./project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Mechanical design projects by Suhayl Hashim Mohammed: an automatic injera baking machine, hydraulic lifts and jacks, mechanisms, assemblies, product designs and simulation studies.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow={projectsIntro.eyebrow}
        title={projectsIntro.title}
        body={projectsIntro.body}
      />

      <section className="mx-auto max-w-[1200px] px-5 pt-12 md:px-10">
        <Reveal>
          <ProjectGrid projects={listedProjects} />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
