import { useTranslations } from "next-intl";
import { Container } from "./Container";
import { ContactForm } from "./ContactForm";
import { SOCIALS, PERSON, mailHref, telHref } from "@/shared/site";

export function ContactSection() {
  const t = useTranslations("contact");

  const CHANNELS = [
    { label: "Email", value: PERSON.email, href: mailHref },
    ...PERSON.phones.map((p) => ({ label: t("phone"), value: p, href: telHref(p) })),
    ...SOCIALS.map((s) => ({ label: s.label, value: s.value, href: s.href })),
  ];

  return (
    <section id="contact" className="scroll-mt-16 bg-surface py-24 max-md:py-16">
      <Container className="grid items-start gap-x-16 gap-y-12 px-12 max-md:px-6 lg:grid-cols-2">
        <div>
          <h2 className="section-title">{t("title")}</h2>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-muted">{t("lead")}</p>

          <dl className="mt-8 max-w-[460px]">
            {CHANNELS.map((c) => (
              <div key={c.value} className="flex items-baseline gap-3 sm:gap-4">
                <dt className="w-20 sm:w-24 shrink-0 text-[15px] text-muted">{c.label}</dt>
                <dd className="min-w-0">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                    className="inline-block py-2 font-medium max-sm:text-[15px] [overflow-wrap:anywhere] underline-offset-4 hover:text-accent hover:underline"
                  >
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-[20px] border border-line bg-elevated p-8 max-md:p-5">
          <h3 className="text-[20px] font-semibold tracking-[-0.01em]">{t("form_title")}</h3>
          <p className="mt-1 mb-6 text-[15px] text-muted">{t("form_sub")}</p>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
