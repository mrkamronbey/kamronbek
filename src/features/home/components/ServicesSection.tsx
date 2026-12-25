import { useTranslations } from "next-intl";
import { Container } from "@/shared/components";

const SERVICES = [
  { key: "s1", tech: "React Native, TypeScript" },
  { key: "s2", tech: "React, Next.js, TypeScript" },
  { key: "s3", tech: "Core Web Vitals, Redux Toolkit, React Query" },
];

export function ServicesSection() {
  const t = useTranslations("services");

  return (
    <section id="services" className="scroll-mt-16 py-24 max-md:py-16">
      <Container className="grid gap-x-16 gap-y-8 px-12 max-md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="section-title">{t("title")}</h2>
          <a href="#contact" className="text-link mt-4">{t("cta")}</a>
        </div>

        <ul className="divide-y divide-line border-t border-line">
          {SERVICES.map(({ key, tech }) => (
            <li key={key} className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[1fr_1.2fr]">
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em]">{t(`${key}_title`)}</h3>
              <div>
                <p className="leading-[1.6]">{t(`${key}_desc`)}</p>
                <p className="mt-2 text-[14px] text-muted">{tech}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
