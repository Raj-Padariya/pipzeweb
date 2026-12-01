import type { ReactNode } from "react";

// Round icon medal with a bright arc orbiting its rim (first built for the IB "Who it's for" tiles).
// "gold" suits dark sections, "brand" (purple) suits light ones. Place it inside a `group` so it lifts and brightens on hover.
const tones = {
  gold: {
    medal:
      "bg-[#3d1770] bg-[radial-gradient(circle_at_35%_28%,rgb(255_220_130/0.22),rgb(253_206_42/0.05)_55%,transparent_75%)] text-gold-300 shadow-[inset_0_0_0_1px_rgb(253_206_42/0.35),0_0_24px_-6px_rgb(253_206_42/0.45)] group-hover:shadow-[inset_0_0_0_1px_rgb(253_206_42/0.7),0_0_34px_rgb(253_206_42/0.28),0_14px_34px_rgb(42_16_82/0.5)]",
    arc: "bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgb(255_233_179/0.95)_330deg,transparent_360deg)] opacity-55",
  },
  brand: {
    medal:
      "bg-white bg-[radial-gradient(circle_at_35%_28%,rgb(133_71_194/0.14),transparent_70%)] text-brand-700 shadow-[inset_0_0_0_1px_rgb(95_37_158/0.22),0_0_22px_-8px_rgb(95_37_158/0.45)] group-hover:shadow-[inset_0_0_0_1px_rgb(95_37_158/0.5),0_0_30px_rgb(133_71_194/0.22),0_14px_30px_-10px_rgb(95_37_158/0.4)]",
    arc: "bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgb(133_71_194/0.95)_320deg,rgb(253_206_42/0.9)_345deg,transparent_360deg)] opacity-70",
  },
};

export function IconMedal({ tone = "gold", className = "size-14", children }: { tone?: keyof typeof tones; className?: string; children: ReactNode }) {
  const style = tones[tone];
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full transition duration-500 group-hover:-translate-y-[3px] ${style.medal} ${className}`}>
      <span
        aria-hidden
        className={`absolute -inset-[5px] animate-[hero-orbit_6s_linear_infinite] rounded-full transition-opacity duration-500 [mask:radial-gradient(farthest-side,transparent_calc(100%-1.5px),#000_calc(100%-1px))] group-hover:opacity-100 motion-reduce:animate-none ${style.arc}`}
      />
      {children}
    </span>
  );
}
