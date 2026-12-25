import Image from "next/image";
import { useTranslations } from "next-intl";
import { Download, Mail } from "lucide-react";
import { Container, SocialIcon } from "@/shared/components";
import { SOCIALS, PERSON, mailHref } from "@/shared/site";

const iconLink =
  "flex size-11 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white";

/** The hero is a motorway sign: green panel, white inset border, portrait standing in front of it. */
export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section id="home" className="pt-28 lg:pt-32">
      <Container className="px-12 max-md:px-4">
        <div className="on-sign relative rounded-[28px] bg-sign text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-2.5 rounded-[20px] border-[3px] border-white"
          />

          <div className="relative grid lg:min-h-[min(640px,calc(100svh-160px))] md:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col justify-center px-8 pt-12 pb-8 sm:px-12 md:py-16 lg:pl-16">
              <h1 className="text-[clamp(38px,6.2vw,88px)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Komronbek
                <br />
                Sunnatov
              </h1>

              <p className="mt-6 max-w-[30ch] text-[clamp(18px,1.7vw,23px)] font-medium leading-[1.4] text-balance">
                {t("desc")}
              </p>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.6] text-white/85">
                {t("proof")} {t("open")}.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-12 items-center rounded-lg bg-route px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-white"
                >
                  {t("btn_projects")}
                </a>
                <a
                  href="/cv.pdf"
                  download
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-white/60 px-5 text-[15px] font-medium transition-colors hover:border-white"
                >
                  <Download size={16} aria-hidden />
                  {t("cv")}
                </a>
              </div>

              <div className="mt-6 -ml-3 flex">
                <a href={mailHref} aria-label="Email" className={iconLink}>
                  <Mail size={18} />
                </a>
                {SOCIALS.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className={iconLink}
                  >
                    <SocialIcon platform={s.platform} size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative max-md:h-[340px]">
              <Image
                src="/myphoto.webp"
                alt={PERSON.name}
                width={1000}
                height={1543}
                sizes="(max-width: 768px) 260px, 480px"
                loading="eager"
                fetchPriority="high"
                className="pointer-events-none absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none object-contain object-bottom md:h-[min(100%,64vw)] lg:h-[108%] md:-translate-x-[54%]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
