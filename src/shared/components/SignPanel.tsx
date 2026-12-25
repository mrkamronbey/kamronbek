import type { ReactNode } from "react";

/** Motorway sign: green panel with a white inset border. */
export function SignPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`on-sign relative rounded-[28px] bg-sign text-white ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-2.5 rounded-[20px] border-[3px] border-white" />
      {children}
    </div>
  );
}
