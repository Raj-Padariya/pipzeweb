import type { ReactNode } from "react";

type IconCardProps = {
  /** Path elements for a 24x24 line icon; drawn twice: in the tile and as a faded corner watermark. */
  icon: ReactNode;
  title: string;
  text: string;
  /** Optional small label beside the tile, e.g. "Step 1". */
  badge?: string;
  /** "dark" = deep purple card with a smaller icon, for use on light bands. */
  tone?: "light" | "dark";
  /** Decorative layer drawn behind the content, e.g. the Ribbons backdrop. */
  background?: ReactNode;
  className?: string;
};

const tones = {
  light: {
    card: "bg-white ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] hover:shadow-[0_24px_50px_-24px_rgb(61_23_102/0.4)] hover:ring-brand-400/70",
    watermark: "-top-3 -right-3 size-32 text-brand-500/[0.08] group-hover:text-brand-500/[0.14]",
    tile: "size-14 rounded-2xl bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_55%,#3d1766_100%)] text-gold-400 shadow-[0_12px_24px_-10px_rgb(95_37_158/0.7)] ring-white/40",
    glyph: "size-7",
    stroke: 2,
    badge: "bg-brand-700/10 text-brand-700",
    title: "text-brand-950",
    text: "text-brand-900/70",
  },
  dark: {
    card: "bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] ring-white/10 shadow-[0_24px_50px_-26px_rgb(61_23_102/0.8)] hover:shadow-[0_30px_60px_-26px_rgb(61_23_102/0.9)] hover:ring-gold-400/40",
    watermark: "-right-2 -bottom-2 size-24 text-white/[0.06] group-hover:text-gold-400/[0.12]",
    tile: "size-12 rounded-xl bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] text-white shadow-[0_12px_24px_-10px_rgb(20_6_40/0.7)] ring-white/30",
    glyph: "size-6",
    stroke: 2.6,
    badge: "bg-gold-400/15 text-gold-400 ring-1 ring-gold-400/30",
    title: "text-white",
    text: "text-white/70",
  },
};

function LineIcon({ icon, className, strokeWidth }: { icon: ReactNode; className: string; strokeWidth: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {icon}
    </svg>
  );
}

// Feature card: purple-gradient icon tile with a gold glyph, plus an oversized faded copy of the icon in the corner.
export function IconCard({ icon, title, text, badge, tone = "light", background, className = "" }: IconCardProps) {
  const t = tones[tone];
  return (
    <article
      className={`group relative isolate flex h-full min-h-[12.5rem] flex-col overflow-hidden rounded-[1.75rem] p-6 ring-1 transition duration-300 hover:-translate-y-1 ${t.card} ${className}`}
    >
      {background && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {background}
        </div>
      )}
      <LineIcon icon={icon} strokeWidth={1.6} className={`pointer-events-none absolute -z-10 transition duration-500 group-hover:-rotate-6 ${t.watermark}`} />
      <div className="flex items-center justify-between gap-3">
        <span
          className={`grid place-items-center ring-1 transition duration-300 group-hover:scale-105 group-hover:-rotate-6 ${t.tile}`}
        >
          <LineIcon icon={icon} strokeWidth={t.stroke} className={t.glyph} />
        </span>
        {badge && <span className={`rounded-full px-3 py-1 font-display text-xs font-bold tracking-[0.16em] uppercase ${t.badge}`}>{badge}</span>}
      </div>
      <h3 className={`mt-auto pt-8 font-display text-lg font-semibold ${t.title}`}>{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${t.text}`}>{text}</p>
    </article>
  );
}
