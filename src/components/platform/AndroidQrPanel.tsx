import Image from "next/image";
import { links } from "@/content/site";

const img = (file: string) => `/images/platform/android/${file}`;

const downloads = [
  { label: "MT5 for Android", sub: "Pipze Market server", href: links.mt5Android },
  { label: "MT5 for iOS", sub: "App Store", href: links.mt5Ios },
  { label: "Download MT5 APK", sub: "Direct install", href: links.mt5Apk },
];

export function AndroidQrPanel() {
  return (
    <div className="relative mx-auto grid w-full max-w-lg items-center gap-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
      <div aria-hidden className="absolute inset-x-[-6%] top-[12%] bottom-[-2%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <Image src={img("mt5.webp")} alt="Phone 1" width={625} height={1024} priority className="mx-auto h-auto w-44 sm:w-full" />

      <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-brand-700/8">
        <div className="flex items-center gap-4">
          <div className="relative grid size-24 shrink-0 place-items-center rounded-2xl border border-line bg-white p-2">
            <Image src={img("qr.webp")} alt="Qr" width={80} height={81} className="size-full" />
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
              className="group flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line px-4 py-2 transition hover:border-brand-700/40 hover:bg-brand-700/4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <span>
                <span className="block text-sm font-semibold text-ink">{item.label}</span>
                <span className="block text-xs text-muted">{item.sub}</span>
              </span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4 text-brand-700 transition group-hover:translate-y-0.5" aria-hidden>
                <path d="M12 4v12M6 11l6 6 6-6M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
