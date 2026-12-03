import Image from "next/image";
import { AppScreen, PhoneMock } from "@/components/platform/PlatformArt";
import { links } from "@/content/site";

export function IosPhoneStackPanel() {
  return (
    <div className="group relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-x-[4%] top-[14%] bottom-[18%] -z-10 rounded-[3rem] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />

      <div role="img" aria-label="Pipze MT5 app on two iPhones" className="relative mx-auto flex h-[22rem] max-w-sm items-end justify-center sm:h-[26rem]">
        <PhoneMock className="absolute bottom-6 left-1/2 w-40 translate-x-[-8%] rotate-[8deg] transition duration-500 group-hover:translate-x-[2%] group-hover:rotate-[12deg] sm:w-44">
          <AppScreen kind="quotes" />
        </PhoneMock>
        <PhoneMock className="absolute bottom-2 left-1/2 w-40 -translate-x-[92%] -rotate-[6deg] transition duration-500 group-hover:-translate-x-[102%] group-hover:-rotate-[10deg] sm:w-44">
          <AppScreen kind="chart" />
        </PhoneMock>
      </div>

      <div className="theme-light relative mx-auto -mt-2 flex max-w-sm items-center justify-between gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-ink shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] ring-1 ring-brand-300/40">
        <p className="text-xs font-semibold text-ink">iPhone &amp; iPad · MT5</p>
        <div className="flex gap-2">
          <a href={links.mt5Android} target="_blank" rel="noopener noreferrer" className="rounded-lg transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
            <Image src="/images/platform/mt5-broker/google-play.png" alt="Get it on Google Play" width={162} height={48} className="h-9 w-auto" />
          </a>
          <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className="rounded-lg transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
            <Image src="/images/app-store.png" alt="Download on the App Store" width={162} height={48} className="h-9 w-auto" />
          </a>
        </div>
      </div>
    </div>
  );
}
