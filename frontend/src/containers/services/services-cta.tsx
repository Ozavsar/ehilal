import CustomButton from "@/components/custom-button";
import { RocketGlyph } from "@/components/header/rocket-dock";
import { INTERNAL_ROUTES } from "@/config/constants/app-routes";
import { cn } from "@/lib/utils";

interface ServicesCtaProps {
  title: string;
  text: string;
}

// The trail, in px from the box's bottom-right corner (scaled by --trail-scale per breakpoint)
const RUN_Y = -22;
const RUN_WAVE = { length: 120, height: 5 };
// The knot: one loop of a prolate cycloid (x = a·t − b·sin t), 2b tall, rounder as b/a grows
const LOOP = { x: -52, a: 2.5, b: 17 };
const CLIMB_X = -16;
const CLIMB_WAVE = { length: 80, height: 3 };

interface Waves {
  /** The axis the waves travel along; they swing across it around `base` */
  axis: "x" | "y";
  from: number;
  base: number;
  /** Length of one half-wave, negative to travel up or left */
  half: number;
  height: number;
  count: number;
  /** Start or end flat, to join a straight part smoothly */
  flatStart?: boolean;
  flatEnd?: boolean;
}

// Half-waves of a cubic sine (each a C command)
function waves({ axis, from, base, half, height, count, flatStart, flatEnd }: Waves) {
  let d = "";
  for (let i = 0, at = from; i < count; i++, at += half) {
    const swing = base + (i % 2 ? 1 : -1) * height * (4 / 3);
    const c1 = flatStart && i === 0 ? base : swing;
    const c2 = flatEnd && i === count - 1 ? base : swing;
    const [p1, p2, end] = [at + half / 3, at + (2 * half) / 3, at + half];
    d +=
      axis === "x"
        ? `C${p1} ${c1} ${p2} ${c2} ${end} ${base}`
        : `C${c1} ${p1} ${c2} ${p2} ${base} ${end}`;
  }
  return d;
}

/**
 * Gentle waves from beyond the left edge (clipped by the box) along the bottom padding, a loop
 * right of the button, then a gentle wave up the right padding to the rocket. Built once at load.
 */
function buildTrail() {
  const entryX = LOOP.x - LOOP.a * Math.PI;
  const exitX = LOOP.x + LOOP.a * Math.PI;
  const runHalf = RUN_WAVE.length / 2;
  const runCount = Math.ceil(2400 / runHalf);
  const runStart = entryX - runCount * runHalf;
  let d = `M${runStart} ${RUN_Y}`;
  d += waves({
    axis: "x",
    from: runStart,
    base: RUN_Y,
    half: runHalf,
    height: RUN_WAVE.height,
    count: runCount,
    flatEnd: true,
  });
  for (let step = 0; step <= 48; step++) {
    const t = -Math.PI + (step / 48) * 2 * Math.PI;
    const px = LOOP.x + LOOP.a * t - LOOP.b * Math.sin(t);
    const py = RUN_Y - LOOP.b - LOOP.b * Math.cos(t);
    d += `L${px.toFixed(2)} ${py.toFixed(2)}`;
  }
  const climbStart = RUN_Y - 28;
  d += `C${exitX + 14} ${RUN_Y} ${CLIMB_X} ${RUN_Y - 10} ${CLIMB_X} ${climbStart}`;
  const climbHalf = CLIMB_WAVE.length / 2;
  d += waves({
    axis: "y",
    from: climbStart,
    base: CLIMB_X,
    half: -climbHalf,
    height: CLIMB_WAVE.height,
    count: Math.ceil(1400 / climbHalf),
    flatStart: true,
  });
  return d;
}

const TRAIL_PATH = buildTrail();

const SPARKLES = [
  "top-[22%] left-[7%] size-3",
  "top-[58%] left-[3%] size-2",
  "top-[12%] left-[80%] size-3",
  "top-[10%] left-[30%] size-2",
];

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="-8 -8 16 16" className={cn("fill-on-primary-container/30 absolute", className)}>
      <path d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8Z" />
    </svg>
  );
}

/**
 * The site's rocket at the end of a dotted trail that knots once beside the button. The trail is
 * drawn from the bottom-right corner, so it stays in the padding at every width; it is clipped
 * where the rocket starts (--rocket-y), so no dots run ahead of the rocket.
 */
function RocketTrail() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-1 [--rocket-y:4rem] [--trail-scale:1] sm:[--trail-scale:1.25] lg:[--rocket-y:5.5rem] lg:[--trail-scale:2]"
    >
      <svg className="absolute inset-0 size-full [clip-path:inset(var(--rocket-y)_0_0_0)]">
        <g className="translate-full scale-(--trail-scale)">
          <path
            d={TRAIL_PATH}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2 12"
            className="stroke-on-primary-container/30"
          />
        </g>
      </svg>
      <span className="absolute top-(--rocket-y) right-[calc(16px*var(--trail-scale))] w-6 translate-x-1/2 -translate-y-full sm:w-7 lg:w-9">
        <svg viewBox="0 0 32 44" className="absolute inset-0 size-full">
          <path d="M11.5 35Q16 50 20.5 35Z" className="fill-tertiary-fixed-dim" />
        </svg>
        <RocketGlyph className="relative block h-auto w-full" />
      </span>
      {SPARKLES.map((className) => (
        <Sparkle key={className} className={className} />
      ))}
    </div>
  );
}

// The closing call to action
export default function ServicesCta({ title, text }: ServicesCtaProps) {
  return (
    <section
      aria-labelledby="services-cta-heading"
      className="bg-primary-container text-on-primary-container relative isolate flex flex-col items-center gap-4 overflow-hidden rounded-xl px-8 py-10 text-center sm:px-12 sm:py-14"
    >
      <RocketTrail />
      <h2 id="services-cta-heading" className="type-headline-medium sm:type-headline-large">
        {title}
      </h2>
      <p className="type-body-large max-w-2xl text-pretty">{text}</p>
      <CustomButton href={INTERNAL_ROUTES.CONTACT.path} text="Get in touch" className="mt-2" />
    </section>
  );
}
