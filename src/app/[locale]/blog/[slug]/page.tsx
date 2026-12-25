import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Container, ReadingProgress } from "@/shared/components";
import { formatPostDate, getPostBySlug, getPosts, postSlugs } from "@/features/blog/data/blog";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, SITE_URL, SITE_NAME } from "@/shared/seo";

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
    ogType: "article",
  });
}

export default async function BlogDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale);
  if (!post) notFound();

  const t = await getTranslations("blogDetail");
  const tm = await getTranslations({ locale, namespace: "meta" });

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: tm("blog_title"), item: `${SITE_URL}/${locale}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/${locale}/blog/${post.slug}` },
    ],
  };

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: locale,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: "Komronbek Sunnatov", url: SITE_URL },
    publisher: { "@type": "Person", name: "Komronbek Sunnatov" },
    mainEntityOfPage: `${SITE_URL}/${locale}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ReadingProgress />
      <Container className="px-12 pt-24 pb-20 max-md:px-6 max-md:pt-20 max-md:pb-14">
        <article className="mx-auto max-w-[720px]">
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-content">
            <ArrowLeft size={16} aria-hidden /> {t("back")}
          </Link>

          <h1 className="mt-6 text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance">
            {post.title}
          </h1>
          <p className="mt-5 text-[clamp(18px,1.6vw,21px)] leading-[1.5]">{post.excerpt}</p>
          <p className="mt-4 text-[15px] text-muted">
            <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>, {post.tags.join(", ")}
          </p>

          <div className="mt-10 space-y-5 border-t border-line pt-10 text-[17px] leading-[1.75]">
            {post.content.map((block) => (
              <section key={block.body}>
                {block.heading && (
                  <h2 className="mt-10 mb-3 text-[24px] font-semibold leading-[1.25] tracking-[-0.02em]">{block.heading}</h2>
                )}
                <p>{block.body}</p>
              </section>
            ))}
          </div>
        </article>
      </Container>

      <section className="bg-surface py-16 max-md:py-12">
        <Container className="px-12 max-md:px-6">
          <div className="mx-auto max-w-[720px]">
            <h2 className="text-[26px] font-semibold tracking-[-0.02em]">{t("more")}</h2>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {getPosts(locale).filter((p) => p.slug !== slug).slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="block py-4 text-[17px] font-medium decoration-accent decoration-2 underline-offset-[6px] hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
