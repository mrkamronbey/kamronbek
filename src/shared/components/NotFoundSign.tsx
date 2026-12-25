import type { ReactNode } from "react";
import { Container } from "./Container";
import { SignPanel } from "./SignPanel";

interface Props {
  title: string;
  desc: string;
  /** Link back to a working page. */
  children: ReactNode;
}

/** 404 as the "dead end" road sign. */
export function NotFoundSign({ title, desc, children }: Props) {
  return (
    <section className="flex min-h-[calc(100svh-100px)] items-center pt-28 pb-16">
      <Container className="px-12 max-md:px-4">
        <SignPanel>
          <div className="relative grid items-center gap-8 px-8 py-14 sm:px-12 md:grid-cols-[1.25fr_1fr] lg:px-16 lg:py-20">
            <div>
              <h1 className="section-title">{title}</h1>
              <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-white/85">{desc}</p>
              <div className="mt-8">{children}</div>
            </div>
            <svg aria-hidden viewBox="0 0 200 200" className="mx-auto w-full max-w-[260px] max-md:max-w-[150px] max-md:row-start-1 max-md:mx-0">
              <path d="M100 200 V78" stroke="white" strokeWidth="34" />
              <path d="M34 60 H166" stroke="#e5402f" strokeWidth="40" />
            </svg>
          </div>
        </SignPanel>
      </Container>
    </section>
  );
}
