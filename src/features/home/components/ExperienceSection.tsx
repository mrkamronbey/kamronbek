"use client";

import { useState, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components";
import { EXPERIENCE, type ExperienceItem } from "../data/experience";
import type { Locale } from "@/i18n/routing";

/* Road geometry in a 1200 × 350 viewBox. `at` = share of the road's length driven at that stop. */
const ROAD =
  "M60 215 C160 215 180 95 310 95 C440 95 440 225 575 225 C710 225 720 105 850 105 C980 105 1010 195 1135 195";
const STOPS = [
  { x: 60,   y: 215, at: 0 },
  { x: 310,  y: 95,  at: 0.2374 },
  { x: 575,  y: 225, at: 0.4912 },
  { x: 850,  y: 105, at: 0.7476 },
  { x: 1135, y: 195, at: 1 },
];
const SIDE_ROADS =
  "M-20 60 H150 Q200 60 230 100 L400 340 M420 -20 V60 Q420 110 460 140 L700 340 M700 -20 L980 340 M1040 -20 V120 Q1040 160 1080 190 L1220 300";

const startOf = (item: ExperienceItem) => item.period.split(" — ")[0];

function Details({ item }: { item: ExperienceItem }) {
  return (
    <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.02em] max-lg:hidden">{item.company}</h3>
        <p className="font-medium lg:mt-2">{item.role}</p>
        <p className="mt-1 text-[15px] text-muted">{item.period}</p>
        <p className="text-[15px] text-muted">{item.location.split(" · ").join(", ")}</p>
      </div>
      <div className="text-[15px] leading-[1.65]">
        <p className="max-w-[68ch]">{item.desc}</p>
        <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 text-muted marker:text-accent">
          {item.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <p className="mt-4 text-[14px] text-muted">{item.skills.join(", ")}</p>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const t = useTranslations("experience");
  const locale = useLocale() as Locale;
  const stops = [...EXPERIENCE[locale]].sort((a, b) => a.start.localeCompare(b.start));
  const last = stops.length - 1;

  const [selected, setSelected] = useState(last);
  const [openRow, setOpenRow] = useState<number | null>(last);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const next = {
      ArrowRight: Math.min(selected + 1, last),
      ArrowLeft: Math.max(selected - 1, 0),
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    document.getElementById(`stop-${next}`)?.focus();
  }

  return (
    <section id="experience" className="scroll-mt-16 bg-surface py-24 max-md:py-16">
      <Container className="px-12 max-md:px-6">
        <div className="mb-12 grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.4fr] max-md:mb-8">
          <h2 className="section-title">{t("title")}</h2>
          <div>
            <p className="max-w-[56ch] text-[17px] leading-[1.6]">{t("note")}</p>
            <Link href="/about" className="text-link mt-3">{t("about")}</Link>
          </div>
        </div>

        {/* Desktop: the route map */}
        <div className="max-lg:hidden">
          <div className="on-sign relative overflow-hidden rounded-[20px] bg-sign text-white">
            <svg aria-hidden viewBox="0 0 1200 350" className="block w-full">
              <path d={SIDE_ROADS} fill="none" stroke="white" strokeOpacity="0.11" strokeWidth="9" />
              <path d={ROAD} fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="10" strokeLinecap="round" />
              <path
                d={ROAD}
                pathLength={1}
                fill="none"
                stroke="var(--route)"
                strokeWidth="10"
                strokeDasharray="1 1"
                className="route-drive"
                style={{ strokeDashoffset: 1 - STOPS[selected].at }}
              />
              {STOPS.map((s, i) => (
                <circle key={s.x} cx={s.x} cy={s.y} r="12" fill={i <= selected ? "var(--route)" : "white"} stroke="var(--sign)" strokeWidth="5" />
              ))}
              <g
                className="route-drive"
                style={{ offsetPath: `path("${ROAD}")`, offsetRotate: "0deg", offsetDistance: `${STOPS[selected].at * 100}%` }}
              >
                <circle r="25" fill="var(--route)" stroke="var(--sign)" strokeWidth="5" />
                <Truck x={-14} y={-14} width={28} height={28} color="var(--ink)" />
              </g>
            </svg>

            <div role="tablist" aria-label={t("hint")} onKeyDown={onKeyDown}>
              {stops.map((item, i) => {
                const { x, y } = STOPS[i];
                const below = y > 150;
                const align = i === 0 ? "left" : i === last ? "right" : "center";
                return (
                  <button
                    key={item.start}
                    id={`stop-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={selected === i}
                    aria-controls="stop-panel"
                    tabIndex={selected === i ? 0 : -1}
                    onClick={() => setSelected(i)}
                    className={`absolute cursor-pointer rounded-lg px-2 text-[14px] leading-[1.3] text-white ${below ? "pt-14 pb-1" : "pt-1 pb-14"} ${
                      selected === i ? "font-semibold" : "font-normal hover:underline"
                    }`}
                    style={{
                      width: align === "left" ? "27%" : "17%",
                      textAlign: align,
                      left: align === "left" ? "2.4%" : align === "right" ? undefined : `${(x / 1200) * 100}%`,
                      right: align === "right" ? "2.6%" : undefined,
                      top: below ? `calc(${(y / 350) * 100}% - 24px)` : undefined,
                      bottom: below ? undefined : `calc(${(1 - y / 350) * 100}% - 24px)`,
                      transform: align === "center" ? "translateX(-50%)" : undefined,
                    }}
                  >
                    <span className="block">{item.company}</span>
                    <span className="block font-normal text-white/85">{startOf(item)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div id="stop-panel" role="tabpanel" aria-labelledby={`stop-${selected}`} className="min-h-[250px] pt-10">
            <Details item={stops[selected]} />
          </div>
        </div>

        {/* Mobile and tablet: the same route, driven top to bottom, newest first */}
        <ol className="relative lg:hidden">
          <div aria-hidden className="absolute top-6 bottom-8 left-[9px] w-1 rounded-full bg-sign" />
          {stops.map((item, i) => ({ item, i })).reverse().map(({ item, i }) => {
            const open = openRow === i;
            return (
              <li key={item.start} className="relative pl-10">
                <span
                  aria-hidden
                  className={`absolute top-[18px] left-0 size-[22px] rounded-full border-4 border-sign ${open ? "bg-route" : "bg-white"}`}
                />
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`row-${i}`}
                  onClick={() => setOpenRow(open ? null : i)}
                  className="flex w-full items-start justify-between gap-4 py-3.5 text-left"
                >
                  <span>
                    <span className="block text-[17px] font-semibold leading-snug">{item.company}</span>
                    <span className="block text-[14px] text-muted">
                      {startOf(item)}
                    </span>
                  </span>
                  <ChevronDown size={18} aria-hidden className={`mt-1 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                <div id={`row-${i}`} hidden={!open} className="pb-6">
                  <Details item={item} />
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
