import { useTranslations } from "next-intl";
import { ContactSection, PageHeader } from "@/shared/components";
import { BlogList } from "./components/BlogList";

export function BlogModule() {
  const t = useTranslations();

  return (
    <>
      <PageHeader title={t("meta.blog_title")} lead={t("blogPage.lead")} />
      <BlogList />
      <ContactSection />
    </>
  );
}
