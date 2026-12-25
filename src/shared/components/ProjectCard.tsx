import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/features/projects/data/projects";
import { RouteSketch } from "./RouteSketch";

/** The heading holds the link; its ::after stretches it over the whole card. */
export function ProjectCard({ project: p }: { project: Project }) {
  const t = useTranslations(`projects.items.${p.slug}`);

  return (
    <article className="group relative">
      <RouteSketch slug={p.slug} />
      <h2 className="mt-5 text-[clamp(24px,2.6vw,32px)] font-semibold leading-[1.1] tracking-[-0.025em]">
        <Link
          href={`/projects/${p.slug}`}
          className="decoration-accent decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:rounded-[20px] group-hover:underline"
        >
          {t("name")}
        </Link>
      </h2>
      <p className="mt-2 max-w-[56ch] leading-[1.6] text-muted">{p.desc}</p>
      <p className="mt-3 text-[14px] text-muted">{p.tags.join(", ")}</p>
    </article>
  );
}
