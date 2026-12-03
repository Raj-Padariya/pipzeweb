import { AppScreen, Glyph, PhoneMock, QrArt, lightCard } from "@/components/platform/PlatformArt";
import { links } from "@/content/site";

const downloads = [
  { label: "MT5 for Android", sub: "Pipze Market server", href: links.mt5Android },
  { label: "MT5 for iOS", sub: "App Store", href: links.mt5Ios },
  { label: "Download MT5 APK", sub: "Direct install", href: links.mt5Apk },
];

export function AndroidQrPanel() {
  return (
    <div className="relative mx-auto grid w-full max-w-lg items-center gap-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
      <div aria-hidden className="absolute inset-x-[-6%] top-[12%] bottom-[-2%] -z-10 rounded-[3rem] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <div role="img" aria-label="Pipze MT5 app on an Android phone" className="mx-auto w-40 -rotate-3 sm:w-full sm:max-w-[12rem]">
        <PhoneMock>
          <AppScreen kind="quotes" />
        </PhoneMock>
      </div>

      <div className={`p-5 ${lightCard}`}>
        <div className="flex items-center gap-4">
          <div className="relative grid size-24 shrink-0 place-items-center rounded-[1.25rem] bg-white p-2 ring-1 ring-brand-300/40">
            <QrArt className="size-full" />
            <span aria-hidden className="absolute inset-x-2 top-2 h-0.5 rounded-full bg-brand-700/70 motion-safe:animate-[qr-scan_2.4s_ease-in-out_infinite]" />
          </div>
          <div>
            <p className="font-display text-base font-bold text-ink">Scan to download</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">Point your phone camera at the code to get the Pipze app.</p>
          </div>
        </div>

        <div className="mt-5 grid gap-2">
          {downloads.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-12 items-center justify-between gap-3 rounded-full px-5 py-2 ring-1 ring-brand-300/40 transition hover:bg-brand-700/4 hover:ring-brand-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <span>
                <span className="block text-sm font-semibold text-ink">{item.label}</span>
                <span className="block text-xs text-muted">{item.sub}</span>
              </span>
              <span className="grid size-8 place-items-center rounded-full bg-gold-400 text-brand-950 transition group-hover:translate-y-0.5">
                <Glyph name="download" className="size-4" strokeWidth={2} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
