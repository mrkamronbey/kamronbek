import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Container, RouteSketch, SignPanel } from "@/shared/components";
import { getProjectBySlug, projectSlugs } from "@/features/projects/data/projects";
import { buildMetadata, SITE_URL, SITE_NAME } from "@/shared/seo";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) return {};
  return buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.title,
    description: project.desc,
    images: project.image ? [`/projects/${project.image}`] : undefined,
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();

  const t = await getTranslations("projectDetail");
  const tm = await getTranslations({ locale, namespace: "meta" });
  const ti = await getTranslations("projects.items");
  const next = projectSlugs[(projectSlugs.indexOf(slug) + 1) % projectSlugs.length];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: tm("projects_title"), item: `${SITE_URL}/${locale}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/${locale}/projects/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Container className="px-12 pt-24 max-md:px-4 max-md:pt-20">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-content max-md:px-2">
          <ArrowLeft size={16} aria-hidden /> {t("back")}
        </Link>

        <SignPanel className="mt-2">
          <div className="relative grid items-center gap-x-8 md:grid-cols-[1fr_1.1fr]">
            <div className="px-8 pt-12 sm:px-12 md:py-14 md:pr-0 lg:pl-16">
              <h1 className="text-[clamp(38px,5.4vw,76px)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {ti(`${slug}.name`)}
              </h1>
              <p className="mt-5 max-w-[36ch] text-[clamp(17px,1.6vw,21px)] font-medium leading-[1.45]">{project.desc}</p>
            </div>
            <div className="p-6 md:pl-0">
              <RouteSketch slug={slug} bare />
            </div>
          </div>
        </SignPanel>
      </Container>

      <Container className="grid gap-x-16 gap-y-12 px-12 py-20 max-md:px-6 max-md:py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-[26px] font-semibold tracking-[-0.02em]">{t("about")}</h2>
          <p className="mt-4 max-w-[66ch] text-[17px] leading-[1.7]">{project.longDesc}</p>

          <h2 className="mt-12 text-[26px] font-semibold tracking-[-0.02em]">{t("features")}</h2>
          <ul className="mt-4 max-w-[66ch] list-disc space-y-2.5 pl-5 text-[17px] leading-[1.6] marker:text-accent">
            {project.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>

        <dl className="divide-y divide-line border-y border-line self-start text-[15px] leading-[1.6] [&>div]:grid [&>div]:grid-cols-[130px_1fr] [&>div]:gap-x-4 [&>div]:py-4 [&_dt]:font-semibold [&_dd]:text-muted">
          <div>
            <dt>{t("tech")}</dt>
            <dd>{project.tags.join(", ")}</dd>
          </div>
          <div>
            <dt>{t("year")}</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>{t("code")}</dt>
            <dd>
              {project.githubUrl
                ? <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link py-0!">GitHub</a>
                : t("internal")}
            </dd>
          </div>
          {project.liveUrl && (
            <div>
              <dt>{t("live")}</dt>
              <dd><a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link py-0!">{new URL(project.liveUrl).host}</a></dd>
            </div>
          )}
        </dl>
      </Container>

      <nav aria-label={t("next")} className="bg-surface">
        <Container className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-12 py-12 max-md:px-6">
          <span className="text-[15px] text-muted">{t("next")}</span>
          <Link href={`/projects/${next}`} className="text-[clamp(26px,3vw,38px)] font-semibold tracking-[-0.025em] underline decoration-accent decoration-2 underline-offset-8 hover:text-accent">
            {ti(`${next}.name`)}
          </Link>
        </Container>
      </nav>
    </>
  );
}
