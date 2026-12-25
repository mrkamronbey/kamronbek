import { useTranslations } from "next-intl";
import { ContactSection, PageHeader } from "@/shared/components";
import { ProjectsGrid } from "./components/ProjectsGrid";

export function ProjectsModule() {
  const t = useTranslations();

  return (
    <>
      <PageHeader title={t("projects.title")} lead={t("projectsPage.lead")} />
      <ProjectsGrid />
      <ContactSection />
    </>
  );
}
