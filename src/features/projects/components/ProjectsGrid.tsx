import { useLocale } from "next-intl";
import { Container, ProjectCard } from "@/shared/components";
import { getProjects } from "../data/projects";
import type { Locale } from "@/i18n/routing";

export function ProjectsGrid() {
  const projects = getProjects(useLocale() as Locale);

  return (
    <section className="pb-24 max-md:pb-16">
      <Container className="grid gap-x-10 gap-y-16 px-12 max-md:gap-y-12 max-md:px-6 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </Container>
    </section>
  );
}
