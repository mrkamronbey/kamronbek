import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components";
import { blogPosts } from "@/features/blog/data/blog";

/** One line only: the newest article and a way to the rest. */
export function BlogSection() {
  const t = useTranslations("blog");
  const post = blogPosts[0];
  const note = t("uz_only"); // articles exist only in Uzbek; say so in other languages

  return (
    <section id="blog" className="scroll-mt-16">
      <Container className="px-12 max-md:px-6">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line py-8">
          <h2 className="text-[15px] text-muted">{t("latest")}</h2>
          <p className="flex-1 basis-[320px] text-[17px]">
            <Link href={`/blog/${post.slug}`} lang="uz" className="font-medium hover:text-accent hover:underline underline-offset-4">
              {post.title}
            </Link>
            {note && <span className="ml-3 text-[14px] text-muted">{note}</span>}
          </p>
          <Link href="/blog" className="text-link">{t("all")}</Link>
        </div>
      </Container>
    </section>
  );
}
