// The single sweep of light ribbons from the Security of Funds card, stretched across the whole section.
export function FlowRibbons({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-y-16 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden sm:-inset-y-20">
      <svg viewBox="0 0 1200 520" preserveAspectRatio="none" className={`h-full w-full ${flip ? "-scale-x-100" : ""}`}>
        <path d="M-40 420C220 300 420 520 700 380S1080 120 1260 200" fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="60" />
        <path d="M-40 470C260 360 460 560 760 420S1100 200 1260 260" fill="none" stroke="#b088ee" strokeOpacity="0.18" strokeWidth="2" />
        <path d="M-40 380C240 260 440 470 720 340S1080 80 1260 150" fill="none" stroke="#fdce2a" strokeOpacity="0.25" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
