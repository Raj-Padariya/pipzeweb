"use client";

import type { PointerEvent, ReactNode } from "react";

type PartnerKind = "person" | "chart" | "building" | "tools";

const iconPaths: Record<PartnerKind, string> = {
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  chart: "M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4",
  building: "M4 20h16M6 20V9l6-4 6 4v11M10 20v-5h4v5M9 11h.01M15 11h.01",
  tools: "M12 3 4 7v5c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V7l-8-4Zm-3 9 2 2 4-4",
};

// Each icon keeps a small idle motion, like a medal catching the light.
const iconMotion: Record<PartnerKind, string> = {
  person: "animate-icon-nudge",
  chart: "animate-icon-nudge [animation-delay:0.6s]",
  building: "animate-icon-nudge [animation-delay:1.2s]",
  tools: "animate-check-glow",
};

// Decorative mini visuals for each tile (no figures, so nothing implies a requirement or payout).
const visuals: Record<PartnerKind, ReactNode> = {
  person: (
    <svg viewBox="0 0 200 40" className="h-10 w-full overflow-visible" fill="none">
      <path d="M0 30h200" stroke="rgb(253 206 42 / 0.25)" strokeDasharray="3 4" />
      <path d="M0 32 C30 30 45 24 70 25 S110 18 130 16 170 8 194 6" stroke="#fdce2a" strokeWidth="2" pathLength={1} strokeDasharray="1" className="animate-draw-line motion-reduce:animate-none" />
      <circle cx="194" cy="6" r="9" fill="rgb(253 206 42 / 0.25)" className="origin-[194px_6px] animate-ring-ping motion-reduce:animate-none" />
      <circle cx="194" cy="6" r="4.5" fill="#fff7d1" stroke="#fdce2a" strokeWidth="2" />
    </svg>
  ),
  chart: (
    <div className="flex h-10 items-center gap-1.5">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className={`h-2 flex-1 animate-pass-in rounded-full ${i > 2 ? "bg-gold-400" : "bg-gold-300/60"}`} style={{ animationDelay: `${i * 120}ms` }} />
      ))}
    </div>
  ),
  building: (
    <div className="relative flex h-10 items-end gap-1">
      <span aria-hidden className="absolute inset-x-0 top-1 border-t border-dashed border-gold-400/25" />
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className={`flex-1 animate-pass-in rounded-sm ${i > 7 ? "bg-gold-400" : "bg-white/15"}`}
          style={{ height: `${20 + i * 6.5}%`, animationDelay: `${i * 60}ms` }}
        />
      ))}
    </div>
  ),
  tools: (
    <div className="flex h-10 items-center justify-between">
      {Array.from({ length: 12 }, (_, i) =>
        i === 11 ? (
          <span key={i} className="relative size-3 rounded-full bg-gold-400 shadow-[0_0_10px_rgb(253_206_42/0.9)]">
            <span className="absolute -inset-1.5 animate-ring-ping rounded-full border border-gold-400 motion-reduce:hidden" />
          </span>
        ) : (
          <span key={i} className="size-1.5 rounded-full bg-gold-300/70" />
        ),
      )}
    </div>
  ),
};

// Partner types and pillars from the program copy; the scale labels are words, not figures.
const tiles: { kind: PartnerKind; title: string; text: string; from: string; to: string }[] = [
  { kind: "person", title: "Individual Introducer", text: "Refer traders and grow your earnings with Pipze.", from: "Start", to: "Growing network" },
  { kind: "chart", title: "Fund Manager", text: "Scale the accounts you manage with premium trading benefits.", from: "Your accounts", to: "Scaled" },
  { kind: "building", title: "Financial Institution", text: "An institutional program built to scale your business.", from: "Onboard", to: "Institutional scale" },
  { kind: "tools", title: "Tools & Technology", text: "The tools, transparency and technology to grow.", from: "Transparency", to: "Technology" },
];

export function IbAudienceTiles() {
  // A soft gold light follows the pointer inside the hovered tile.
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((tile, i) => (
        <div
          key={tile.title}
          onPointerMove={handleMove}
          className="group relative isolate flex flex-col overflow-hidden border-white/10 p-6 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(253_206_42/0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <div className="flex items-start justify-between">
            <span className="relative grid size-14 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_28%,rgb(255_220_130/0.2),rgb(253_206_42/0.04)_55%,transparent_75%)] bg-[#110f17] text-gold-300 shadow-[inset_0_0_0_1px_rgb(253_206_42/0.35),0_0_24px_-6px_rgb(253_206_42/0.45)] transition duration-500 group-hover:-translate-y-[3px] group-hover:shadow-[inset_0_0_0_1px_rgb(253_206_42/0.7),0_0_34px_rgb(253_206_42/0.28),0_14px_34px_rgb(0_0_0/0.45)]">
              {/* A bright arc orbits the medal rim; brighter on hover. */}
              <span
                aria-hidden
                className="absolute -inset-[5px] animate-[hero-orbit_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgb(255_233_179/0.95)_330deg,transparent_360deg)] opacity-55 transition-opacity duration-500 [mask:radial-gradient(farthest-side,transparent_calc(100%-1.5px),#000_calc(100%-1px))] group-hover:opacity-100 motion-reduce:animate-none"
              />
              <svg aria-hidden viewBox="0 0 24 24" className={`size-6 motion-reduce:animate-none ${iconMotion[tile.kind]}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={iconPaths[tile.kind]} />
              </svg>
            </span>
            <span className="text-xs font-semibold tracking-[0.2em] text-gold-400/70">{String(i + 1).padStart(2, "0")}</span>
          </div>

          <h3 className="mt-5 bg-[linear-gradient(100deg,#ffe9b3_0%,#ffe9b3_38%,#ffffff_47%,#fdce2a_53%,#ffe9b3_62%,#ffe9b3_100%)] bg-[length:250%_100%] bg-[position:100%_0] bg-clip-text font-display text-xl font-bold text-transparent group-hover:animate-text-shine motion-reduce:animate-none">
            {tile.title}
          </h3>
          <p className="mt-1 text-sm text-white/55">{tile.text}</p>

          <div aria-hidden className="mt-6">
            {visuals[tile.kind]}
            <div className="mt-3 flex justify-between gap-3 text-[10px] font-semibold tracking-[0.16em] uppercase">
              <span className="text-white/40">{tile.from}</span>
              <span className="text-gold-400">{tile.to}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
