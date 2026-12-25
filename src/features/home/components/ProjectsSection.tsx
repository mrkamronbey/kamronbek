import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components";
import { getProjects } from "@/features/projects/data/projects";
import type { Locale } from "@/i18n/routing";
import { RouteSketch } from "./RouteSketch";

export function ProjectsSection() {
  const t = useTranslations("projects");
  const locale = useLocale() as Locale;

  return (
    <section id="projects" className="scroll-mt-16 py-24 max-md:py-16">
      <Container className="px-12 max-md:px-6">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 max-md:mb-8">
          <h2 className="section-title">{t("title")}</h2>
          <Link href="/projects" className="text-link">{t("all")}</Link>
        </div>

        <div className="space-y-20 max-md:space-y-14">
          {getProjects(locale).map(({ slug, tags }) => {
            const name = t(`items.${slug}.name`);
            return (
              <article key={slug} className="grid items-start lg:items-center gap-x-16 gap-y-6 md:grid-cols-2 max-lg:gap-x-10">
                <RouteSketch slug={slug} />

                <div>
                  <h3 className="text-[clamp(26px,3vw,38px)] font-semibold leading-[1.1] tracking-[-0.025em]">
                    {name}
                  </h3>
                  <p className="mt-1.5 text-[17px] text-muted">{t(`items.${slug}.kind`)}</p>

                  <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[15px] leading-[1.6] max-sm:grid-cols-1 max-sm:gap-y-1">
                    {(["problem", "did", "result"] as const).map((key) => (
                      <div key={key} className="contents">
                        <dt className="font-semibold max-sm:mt-2">{t(key)}</dt>
                        <dd className="max-w-[48ch] text-muted">{t(`items.${slug}.${key}`)}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-5 text-[14px] text-muted">{tags.join(", ")}</p>
                  <Link href={`/projects/${slug}`} className="text-link mt-4">
                    {t("details", { name })}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
