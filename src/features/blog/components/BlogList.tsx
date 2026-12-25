"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/shared/components";
import { CATEGORIES, formatPostDate, getPosts } from "../data/blog";

export function BlogList() {
  const t = useTranslations("blogPage");
  const locale = useLocale() as Locale;
  const [active, setActive] = useState("all");
  const posts = getPosts(locale).filter((p) => active === "all" || p.category === active);

  return (
    <section className="pb-24 max-md:pb-16">
      <Container className="px-12 max-md:px-6">
        <div role="group" aria-label={t("filter")} className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={active === cat}
              onClick={() => setActive(cat)}
              className={`min-h-11 cursor-pointer rounded-lg border px-4 text-[15px] font-medium transition-colors ${
                active === cat
                  ? "border-accent bg-accent text-on-accent"
                  : "border-field text-content hover:border-accent"
              }`}
            >
              {cat === "all" ? t("all_category") : cat}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-line border-t border-line">
          {posts.map((p) => (
            <li key={p.slug} className="group relative grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[200px_1fr]">
              <p className="text-[15px] text-muted lg:pt-1">
                <time dateTime={p.date}>{formatPostDate(p.date, locale)}</time>
              </p>
              <div>
                <h2 className="text-[clamp(20px,2.2vw,26px)] font-semibold leading-[1.2] tracking-[-0.02em]">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="decoration-accent decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline"
                  >
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[64ch] leading-[1.6] text-muted">{p.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
