import type { ReactNode } from "react";
import { Ribbons } from "@/components/home5/Platforms";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { courses, ebooks, termLetters, terms } from "@/content/academy";

// 24x24 line glyphs shared by the Academy, Market Analysis and Partner pages.
export const icons = {
  courses: (
    <>
      <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
      <path d="M7 10.5v4.5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.5M21 8.5V14" />
    </>
  ),
  ebooks: (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" />
      <path d="M6.5 8h2M15.5 8h2M6.5 11h2M15.5 11h2" />
    </>
  ),
  webinars: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="m10.5 8.2 3.8 2.3-3.8 2.3V8.2ZM8 20h8M12 16.5V20" />
    </>
  ),
  terminology: <path d="M4 18 8 6l4 12M5.4 14h5.2M14 10h6l-6 8h6" />,
  news: <path d="M5 5h11v14H6.5A1.5 1.5 0 0 1 5 17.5V5ZM16 9h3v8.5a1.5 1.5 0 0 1-3 0V9ZM8 9h5M8 12h5M8 15h3" />,
  vps: (
    <>
      <rect x="4" y="4.5" width="16" height="6" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="6" rx="1.5" />
      <path d="M7.5 7.5h.01M7.5 16.5h.01M11 7.5h5M11 16.5h5" />
    </>
  ),
  signals: <path d="M4 17 9 11.5l3.5 3L20 7M15 7h5v5" />,
  calculator: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 18h.01M12 18h4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  play: <path d="m9 7 8 5-8 5V7Z" />,
  download: <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" />,
  document: <path d="M6 3h8l4 4v14H6V3ZM14 3v4h4M9 12h6M9 16h6" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12h.01" />
    </>
  ),
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3ZM8.5 12l2.5 2.5 4.5-5" />,
  globe: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />,
  users: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
  userPlus: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21v-1a6 6 0 0 1 6-6h2M19 14v6M16 17h6" />
    </>
  ),
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  coins: (
    <>
      <ellipse cx="9" cy="7" rx="6" ry="3" />
      <path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.7-2.7-3-6-3" />
    </>
  ),
  dollar: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  percent: (
    <>
      <path d="M19 5 5 19" />
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="17" r="2.5" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18M16 14.5h2" />
    </>
  ),
  swap: <path d="M4 8h14l-3-3M20 16H6l3 3" />,
  megaphone: <path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1ZM17 8.5a5 5 0 0 1 0 7" />,
  banners: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 15 5-4 4 3 3-2 6 4" />
      <circle cx="15.5" cy="9" r="1.5" />
    </>
  ),
  landing: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18M7 12h6M7 15.5h10" />
    </>
  ),
  brand: <path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8L12 3Z" />,
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" />,
  gold: <path d="M2.5 20h9l-1.5-5H4l-1.5 5ZM12.5 20h9L20 15h-6l-1.5 5ZM7.5 14h9L15 9H9l-1.5 5Z" />,
  bitcoin: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 7.5h3.8a2 2 0 0 1 0 4H9.5m0 0h4.3a2.2 2.2 0 0 1 0 4.5H9.5V7.5M11 6v1.5M11 16.5V18" />
    </>
  ),
  building: <path d="M4 21V8l8-5 8 5v13M2 21h20M9 21v-6h6v6M8 11h.01M12 11h.01M16 11h.01" />,
  oil: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  currency: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5v11" />,
  dashboard: <path d="M3 13h8V3H3v10ZM13 21h8V11h-8v10ZM3 21h8v-6H3v6ZM13 3v6h8V3h-8Z" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export function Line({ name, className = "size-6", strokeWidth = 2 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

const tileSizes = {
  sm: "size-10 rounded-xl [&>svg]:size-5",
  md: "size-14 rounded-2xl [&>svg]:size-7",
};

/** Home-5 icon tile: purple gradient with a gold glyph ("dark" = lighter purple with a white glyph, for dark cards). */
export function IconTile({ name, size = "md", tone = "light", className = "" }: { name: IconName; size?: keyof typeof tileSizes; tone?: "light" | "dark"; className?: string }) {
  const toneClass =
    tone === "light"
      ? "bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_55%,#3d1766_100%)] text-gold-400 shadow-[0_12px_24px_-10px_rgb(95_37_158/0.7)] ring-white/40"
      : "bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] text-white shadow-[0_12px_24px_-10px_rgb(20_6_40/0.7)] ring-white/30";
  return (
    <span className={`grid shrink-0 place-items-center ring-1 transition duration-300 group-hover:scale-105 group-hover:-rotate-6 ${tileSizes[size]} ${toneClass} ${className}`}>
      <Line name={name} strokeWidth={tone === "light" ? 2 : 2.4} />
    </span>
  );
}

/** Home-5 card surfaces. */
export const lightCard =
  "rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgb(61_23_102/0.4)] hover:ring-brand-400/70";
export const darkCard =
  "relative isolate overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] ring-1 ring-white/10 shadow-[0_24px_50px_-26px_rgb(20_6_40/0.8)] transition duration-300 hover:-translate-y-1 hover:ring-gold-400/40";
export const goldBadge = "grid shrink-0 place-items-center rounded-full bg-gold-400 font-display font-bold text-brand-950";

/** Gradient art panel with ribbons, an inner frame and a Pipze watermark; children are the scene. */
export function ScenePanel({ id, children, decorative = true, className = "" }: { id: string; children: ReactNode; decorative?: boolean; className?: string }) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className={`relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-6 text-white shadow-[0_40px_80px_-40px_rgb(20_6_40/0.9)] ring-1 ring-white/10 sm:p-8 ${className}`}
    >
      <Ribbons id={id} tone="dark" className="inset-0 h-full w-full" />
      <span aria-hidden className="pointer-events-none absolute inset-3 -z-10 rounded-[1.6rem] ring-1 ring-white/10" />
      <span aria-hidden className="pointer-events-none absolute -top-24 -left-16 -z-10 size-64 rounded-full bg-brand-500/30 blur-3xl" />
      <PipzeMark className="pointer-events-none absolute -right-10 -bottom-12 -z-10 size-52 text-white/[0.05]" />
      {children}
    </div>
  );
}

// [open, close, high, low] on a 0–100 scale; a steady climb with pullbacks.
const CANDLES = [
  [30, 38, 42, 26],
  [38, 34, 41, 30],
  [34, 45, 48, 32],
  [45, 42, 50, 38],
  [42, 55, 58, 40],
  [55, 51, 60, 47],
  [51, 63, 66, 49],
  [63, 60, 68, 56],
  [60, 72, 76, 58],
  [72, 68, 75, 64],
  [68, 80, 84, 66],
  [80, 86, 92, 77],
];

export function Candles({ className = "", trend = false }: { className?: string; trend?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 200 100" preserveAspectRatio="none" className={className}>
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" x2="200" y1={y} y2={y} className="stroke-white/10" strokeDasharray="3 4" />
      ))}
      {CANDLES.map(([o, c, h, l], i) => {
        const x = 10 + i * 16;
        const up = c >= o;
        return (
          <g key={i} className={up ? "fill-gold-400 stroke-gold-400" : "fill-brand-300 stroke-brand-300"}>
            <line x1={x} x2={x} y1={100 - h} y2={100 - l} strokeWidth="1.5" />
            <rect x={x - 4} y={100 - Math.max(o, c)} width="8" height={Math.max(Math.abs(o - c), 2)} rx="1.5" />
          </g>
        );
      })}
      {trend && <path d="M4 78 C 50 70, 90 52, 130 40 S 180 16, 198 10" fill="none" className="stroke-white/70" strokeWidth="1.5" strokeDasharray="4 4" />}
    </svg>
  );
}

function Bars({ widths, className = "bg-brand-950/10" }: { widths: string[]; className?: string }) {
  return (
    <div className="space-y-2">
      {widths.map((w, i) => (
        <span key={i} className={`block h-2 rounded-full ${w} ${className}`} />
      ))}
    </div>
  );
}

const areaTiles: [IconName, string][] = [
  ["courses", "Courses"],
  ["ebooks", "E-Books"],
  ["webinars", "Webinars"],
  ["terminology", "Glossary"],
];

/** Academy hub: a lesson player over the four learning areas. */
export function AcademyHubScene() {
  return (
    <ScenePanel id="academy-hub">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">Pipze Academy</span>
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/30" />
          <span className="size-2 rounded-full bg-white/30" />
          <span className="size-2 rounded-full bg-gold-400" />
        </span>
      </div>
      <div className="mt-6 rounded-[1.4rem] bg-white p-4 text-brand-950 shadow-[0_24px_40px_-24px_rgb(20_6_40/0.8)]">
        <div className="relative h-28 overflow-hidden rounded-2xl bg-brand-950">
          <Candles trend className="absolute inset-x-3 inset-y-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]" />
          <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-gold-400 text-brand-950 shadow-[0_10px_30px_-6px_rgb(253_206_42/0.8)]">
            <Line name="play" className="size-5 translate-x-0.5" />
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <IconTile name="courses" size="sm" />
          <div className="flex-1">
            <Bars widths={["w-3/4", "w-1/2"]} />
          </div>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-brand-950/10">
          <span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-brand-600 to-gold-400" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {areaTiles.map(([icon, label]) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
            <IconTile name={icon} size="sm" tone="dark" />
            <span className="text-sm font-semibold">{label}</span>
          </div>
        ))}
      </div>
    </ScenePanel>
  );
}

const stackPositions = ["top-16 z-30", "top-8 z-20 scale-[0.93] opacity-90", "top-0 z-10 scale-[0.86] opacity-70"];

/** Fanned stack of the three beginner course cards. */
export function CourseStackScene() {
  return (
    <ScenePanel id="course-stack">
      <div className="relative h-[19rem]">
        {courses.map((course, i) => (
          <div
            key={course.title}
            className={`absolute inset-x-0 origin-top rounded-[1.5rem] bg-white p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)] ring-1 ring-brand-300/40 ${stackPositions[i]}`}
          >
            <div className="flex items-center gap-3">
              <IconTile name="courses" size="sm" />
              <span className="rounded-full bg-brand-700/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-brand-700 uppercase">{course.market}</span>
              <span className="ml-auto grid size-10 place-items-center rounded-full bg-gold-400 text-brand-950 shadow-[0_10px_24px_-8px_rgb(253_206_42/0.9)]">
                <Line name="play" className="size-4 translate-x-px" />
              </span>
            </div>
            <p className="mt-4 font-display text-xl font-bold">{course.title}</p>
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <span key={s} className={`h-1.5 rounded-full ${s < 2 ? "bg-gold-400" : "bg-brand-950/10"}`} />
              ))}
            </div>
            <div className="mt-4 flex gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-950/[0.05] px-3 py-1.5 ring-1 ring-brand-300/40">
                <Line name="target" className="size-3.5 text-brand-700" />
                {course.level}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-950/[0.05] px-3 py-1.5 ring-1 ring-brand-300/40">
                <Line name="clock" className="size-3.5 text-brand-700" />
                {course.duration}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ScenePanel>
  );
}

const coverTones = [
  "bg-gold-400 text-brand-950 -rotate-6",
  "bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-white ring-1 ring-white/20 -translate-y-4 z-10 w-[38%]",
  "bg-white text-brand-950 rotate-6",
];

/** The three Pipze e-book covers standing on a shelf. */
export function EbookShelfScene() {
  return (
    <ScenePanel id="ebook-shelf">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">Pipze eBooks</span>
        <IconTile name="ebooks" size="sm" tone="dark" />
      </div>
      <div className="mt-10 flex items-end justify-center gap-2">
        {ebooks.map((book, i) => (
          <div
            key={book.title}
            className={`relative flex aspect-[3/4] w-[30%] flex-col justify-between overflow-hidden rounded-l-md rounded-r-xl p-3 shadow-[0_24px_40px_-16px_rgb(20_6_40/0.9)] ${coverTones[i]}`}
          >
            <span className="absolute inset-y-0 left-0 w-2 bg-brand-950/20" />
            <PipzeMark className="size-7" />
            <span className="font-display text-[0.7rem] leading-tight font-bold sm:text-xs">{book.title}</span>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-2 h-2 w-11/12 rounded-full bg-white/15" />
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white p-3 text-brand-950">
        <IconTile name="document" size="sm" />
        <div className="flex-1">
          <Bars widths={["w-2/3", "w-1/3"]} />
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-gold-400">
          <Line name="download" className="size-4" />
        </span>
      </div>
    </ScenePanel>
  );
}

/** Webinar screen: presenter, live chart and a big play button. */
export function WebinarScene() {
  return (
    <ScenePanel id="webinar-screen">
      <div className="overflow-hidden rounded-[1.4rem] bg-brand-950/80 ring-1 ring-white/15">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-brand-950 uppercase">
            <span className="size-1.5 rounded-full bg-brand-950" />
            Live
          </span>
        </div>
        <div className="relative aspect-[16/10]">
          <Candles trend className="absolute inset-y-6 right-4 left-[38%] h-[calc(100%-3rem)] w-[calc(62%-1rem)] opacity-90" />
          <svg aria-hidden viewBox="0 0 100 100" className="absolute bottom-0 left-3 h-[78%] text-brand-400">
            <circle cx="50" cy="32" r="18" fill="currentColor" />
            <path d="M10 100c0-24 18-40 40-40s40 16 40 40Z" fill="currentColor" />
          </svg>
          <span className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-gold-400 text-brand-950 shadow-[0_0_0_10px_rgb(253_206_42/0.18),0_16px_40px_-10px_rgb(253_206_42/0.9)]">
            <Line name="play" className="size-7 translate-x-0.5" />
          </span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <span className="block h-full w-2/5 rounded-full bg-gold-400" />
          </span>
          <Line name="users" className="size-4 text-white/70" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex -space-x-2">
          {["bg-gold-400", "bg-brand-400", "bg-white", "bg-brand-600"].map((c) => (
            <span key={c} className={`size-8 rounded-full ring-2 ring-brand-900 ${c}`} />
          ))}
        </span>
        <div className="flex-1 rounded-2xl rounded-bl-sm bg-white/10 p-3 ring-1 ring-white/10">
          <Bars widths={["w-4/5", "w-1/2"]} className="bg-white/25" />
        </div>
      </div>
    </ScenePanel>
  );
}

/** Article card on a stack of papers, with a chart thumbnail. */
export function NewsDeskScene({ id, label, headline, date }: { id: string; label: string; headline: string; date?: string }) {
  return (
    <ScenePanel id={id}>
      <div className="relative pt-6">
        <span className="absolute inset-x-8 top-0 h-full rotate-3 rounded-[1.5rem] bg-white/15" />
        <span className="absolute inset-x-4 top-3 h-full -rotate-2 rounded-[1.5rem] bg-white/25" />
        <div className="relative rounded-[1.5rem] bg-white p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)]">
          <div className="flex items-center gap-3">
            <IconTile name="news" size="sm" />
            <span className="rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase">{label}</span>
            {date && <span className="ml-auto text-xs font-semibold text-brand-700">{date}</span>}
          </div>
          <p className="mt-4 font-display text-lg leading-snug font-bold">{headline}</p>
          <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-4">
            <Bars widths={["w-full", "w-5/6", "w-2/3"]} />
            <div className="relative h-20 w-28 overflow-hidden rounded-xl bg-brand-950">
              <Candles trend className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]" />
            </div>
          </div>
        </div>
      </div>
    </ScenePanel>
  );
}

const lettersWithTerms = new Set(terms.map((t) => t.term[0].toUpperCase()));
const featuredTerm = terms.find((t) => t.example) ?? terms[0];

/** A–Z letter grid with one glossary entry pulled out as a card. */
export function GlossaryScene() {
  return (
    <ScenePanel id="glossary">
      <div className="grid grid-cols-7 gap-1.5">
        {termLetters.map((letter) => (
          <span
            key={letter}
            className={`grid aspect-square place-items-center rounded-lg font-display text-sm font-bold ${
              lettersWithTerms.has(letter) ? "bg-gold-400 text-brand-950 shadow-[0_8px_18px_-8px_rgb(253_206_42/0.9)]" : "bg-white/[0.07] text-white/50 ring-1 ring-white/10"
            }`}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="mt-5 rounded-[1.4rem] bg-white p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)]">
        <div className="flex items-center gap-3">
          <IconTile name="terminology" size="sm" />
          <p className="font-display text-lg font-bold">{featuredTerm.term}</p>
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-brand-900/70">{featuredTerm.definition}</p>
      </div>
    </ScenePanel>
  );
}

const toolChips: [IconName, string][] = [
  ["news", "News"],
  ["signals", "Signals"],
  ["calculator", "Calculators"],
];

/** Analyst desk: a trend chart with tool chips and a calculator tile. */
export function AnalysisScene() {
  return (
    <ScenePanel id="analysis-desk">
      <div className="relative overflow-hidden rounded-[1.4rem] bg-brand-950/80 p-4 ring-1 ring-white/15">
        <div className="flex items-center justify-between">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
          </span>
          <Line name="signals" className="size-5 text-gold-400" />
        </div>
        <Candles trend className="mt-4 h-40 w-full" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {toolChips.map(([icon, label]) => (
          <span key={label} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.07] p-3 text-xs font-semibold ring-1 ring-white/10">
            <IconTile name={icon} size="sm" tone="dark" />
            {label}
          </span>
        ))}
      </div>
    </ScenePanel>
  );
}

const signalLines = [
  { label: "Exit", top: "top-[18%]", tone: "border-gold-400 text-gold-400" },
  { label: "Entry", top: "top-[52%]", tone: "border-white/70 text-white" },
  { label: "Stop-loss", top: "top-[80%]", tone: "border-down text-down" },
];

/** Trade-idea ticket: direction toggle, chart with entry/exit/stop levels and the delivery languages. */
export function SignalScene() {
  return (
    <ScenePanel id="signal-ticket">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">Trading Central</span>
        <span className="flex rounded-full bg-white/10 p-1 text-xs font-bold ring-1 ring-white/15">
          <span className="rounded-full bg-gold-400 px-3 py-1 text-brand-950">Buy</span>
          <span className="px-3 py-1 text-white/60">Sell</span>
        </span>
      </div>
      <div className="relative mt-5 h-52 overflow-hidden rounded-[1.4rem] bg-brand-950/80 ring-1 ring-white/15">
        <Candles className="absolute inset-x-4 inset-y-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] opacity-80" />
        {signalLines.map((line) => (
          <span key={line.label} className={`absolute inset-x-0 border-t border-dashed ${line.top} ${line.tone}`}>
            <span className="absolute -top-3 right-3 rounded-full bg-brand-950 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ring-1 ring-current">
              {line.label}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3 text-brand-950">
        <IconTile name="globe" size="sm" />
        <span className="text-sm font-semibold">English · Hindi · Arabic</span>
        <span className="ml-auto grid size-9 place-items-center rounded-full bg-gold-400">
          <Line name="check" className="size-4" strokeWidth={3} />
        </span>
      </div>
    </ScenePanel>
  );
}
