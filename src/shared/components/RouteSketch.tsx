import type { ReactNode } from "react";

/*
 * Schematic road maps, one per project. They explain what the product deals with;
 * they are deliberately not fake screenshots. Decorative: the text beside them carries the content.
 */

const ROADS = (
  <g stroke="white" strokeOpacity="0.13" strokeWidth="10" fill="none" strokeLinecap="round">
    <path d="M-20 90 H180 Q220 90 240 120 L330 260 Q350 290 390 290 H620" />
    <path d="M120 -20 V210 Q120 250 90 280 L-20 380" />
    <path d="M450 -20 V120 Q450 160 480 190 L620 330" />
    <path d="M-20 200 H560" />
    <path d="M280 440 V330 Q280 300 310 270 L620 20" />
  </g>
);

function Route({ d, dashed }: { d: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--route)"
      strokeWidth="12"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "2 24" : undefined}
    />
  );
}

function Stop({ x, y, filled }: { x: number; y: number; filled?: boolean }) {
  return (
    <circle cx={x} cy={y} r="13" fill={filled ? "var(--route)" : "white"} stroke="var(--sign)" strokeWidth="6" />
  );
}

/** Square plate with a pictogram, like the service signs on a motorway. */
function Plate({ x, y, size = 72, active, children }: {
  x: number; y: number; size?: number; active?: boolean; children: ReactNode;
}) {
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2})`}>
      <rect width={size} height={size} rx={size * 0.2} fill={active ? "var(--route)" : "white"} />
      <g
        transform={`translate(${size * 0.2} ${size * 0.2}) scale(${(size * 0.6) / 24})`}
        fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        {children}
      </g>
    </g>
  );
}

const PUMP = (
  <>
    <path d="M3 21h12M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M4 10h10" />
    <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9l-4-4" />
  </>
);
const TRUCK = (
  <>
    <path d="M14 17V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11h3M9 17h6M19 17h3v-5l-3-4h-5" />
    <circle cx="7" cy="17.5" r="2" />
    <circle cx="17" cy="17.5" r="2" />
  </>
);
const STORE = <path d="M4 11v10h16V11M2 8l2-5h16l2 5a3 3 0 0 1-5 2 4 4 0 0 1-5 0 4 4 0 0 1-5 0 3 3 0 0 1-5-2zM10 21v-6h4v6" />;
const DOC = <path d="M6 2h8l5 5v15H6zM14 2v6h5M9 13h7M9 17h7" />;
const SCREEN = <path d="M2 4h20v13H2zM8 21h8M12 17v4M7 13v-2M12 13V8M17 13v-4" />;

const SKETCHES: Record<string, ReactNode> = {
  "half-tank": (
    <>
      <Route d="M50 350 H190 Q230 350 250 320 L330 200 Q350 170 390 170 H550" />
      <Stop x={50} y={350} />
      <Stop x={550} y={170} />
      <Plate x={150} y={270} size={62}>{PUMP}</Plate>
      <Plate x={300} y={130} size={96} active>{PUMP}</Plate>
      <Plate x={470} y={250} size={62}>{PUMP}</Plate>
    </>
  ),
  "cosmos-driver": (
    <>
      <Route d="M60 80 H190 Q230 80 250 110 L310 200" />
      <Route dashed d="M310 200 L370 290 Q390 320 430 320 H540" />
      <Stop x={60} y={80} filled />
      <Stop x={540} y={320} />
      <Plate x={310} y={200} size={104} active>{TRUCK}</Plate>
      <Plate x={470} y={236} size={62}>{DOC}</Plate>
    </>
  ),
  "cosmos-tms": (
    <>
      <Route d="M70 70 H150 Q180 70 200 95 L300 200" />
      <Route d="M530 70 H450 Q420 70 400 95 L300 200" />
      <Route d="M70 330 H150 Q180 330 200 305 L300 200" />
      <Route d="M530 330 H450 Q420 330 400 305 L300 200" />
      <Plate x={300} y={200} size={116} active>{SCREEN}</Plate>
      <Plate x={80} y={70} size={62}>{TRUCK}</Plate>
      <Plate x={520} y={70} size={62}>{TRUCK}</Plate>
      <Plate x={80} y={330} size={62}>{TRUCK}</Plate>
      <Plate x={520} y={330} size={62}>{DOC}</Plate>
    </>
  ),
  "al-baraka": (
    <>
      <Route d="M130 200 H270 Q310 200 330 170 L370 110 Q390 80 430 80 H500" />
      <Route d="M130 200 H500" />
      <Route d="M130 200 H270 Q310 200 330 230 L370 290 Q390 320 430 320 H500" />
      <Plate x={130} y={200} size={116} active>{SCREEN}</Plate>
      <Plate x={500} y={80} size={76}>{STORE}</Plate>
      <Plate x={500} y={200} size={76}>{STORE}</Plate>
      <Plate x={500} y={320} size={76}>{STORE}</Plate>
    </>
  ),
};

/** `bare` drops the background roads, for use on top of a sign panel. */
export function RouteSketch({ slug, bare }: { slug: string; bare?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className="block aspect-[3/2] w-full rounded-[20px] bg-sign"
    >
      {!bare && ROADS}
      {SKETCHES[slug]}
    </svg>
  );
}
