import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container, SignPanel } from "@/shared/components";
import { PERSON } from "@/shared/site";

const SKILLS = [
  { cat: "Frontend",  list: "React, Next.js, TypeScript, Vue.js" },
  { cat: "Styling",   list: "Tailwind CSS, SCSS, Styled Components" },
  { cat: "Tools",     list: "Git, Vite, Webpack, Storybook" },
  { cat: "Backend",   list: "Node.js, Express, REST API, GraphQL" },
  { cat: "Database",  list: "PostgreSQL, MongoDB, Firebase" },
  { cat: "DevOps",    list: "Docker, CI/CD, Vercel, Netlify" },
];

export function AboutSection() {
  const t = useTranslations();

  return (
    <section id="about" className="pt-32 pb-24 max-md:pt-28 max-md:pb-16">
      <Container className="grid items-start gap-x-16 gap-y-10 px-12 max-md:px-6 md:grid-cols-[1fr_1.4fr] max-lg:gap-x-10">
        <SignPanel className="md:sticky md:top-28 max-md:order-2">
          <Image
            src="/myphoto.webp"
            alt={PERSON.name}
            width={1000}
            height={1543}
            sizes="(max-width: 768px) 80vw, 420px"
            loading="eager"
            className="relative mx-auto h-[min(560px,70svh)] w-auto max-w-full object-contain object-bottom px-4 pt-8"
          />
        </SignPanel>

        <div className="max-md:contents">
          <div className="max-md:order-1">
            <h1 className="section-title">{t("meta.about_title")}</h1>
            <p className="mt-6 max-w-[56ch] text-[clamp(18px,1.6vw,21px)] leading-[1.6]">{t("about.bio1")}</p>
          </div>

          <div className="max-md:order-3">
            <div className="mt-5 max-w-[64ch] space-y-5 leading-[1.7] text-muted max-md:mt-0">
              <p>{t("about.bio2")}</p>
              <p>{t("about.bio3")}</p>
              <p>{t("about.bio4")}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
              <Link href="/#experience" className="text-link">{t("about.experience")}</Link>
              <a href="/cv.pdf" download className="text-link">{t("hero.cv")}</a>
              <Link href="/#contact" className="text-link">{t("about.write")}</Link>
            </div>

            <h2 className="mt-14 text-[26px] font-semibold tracking-[-0.02em]">{t("about.skills")}</h2>
            <dl className="mt-4 divide-y divide-line border-t border-line">
              {SKILLS.map((s) => (
                <div key={s.cat} className="grid grid-cols-[110px_1fr] gap-x-6 py-3.5 text-[15px] leading-[1.6]">
                  <dt className="font-semibold">{s.cat}</dt>
                  <dd className="text-muted">{s.list}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
