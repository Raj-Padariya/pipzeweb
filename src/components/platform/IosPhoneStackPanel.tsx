import Image from "next/image";
import { links } from "@/content/site";

const img = (file: string) => `/images/platform/ios/${file}`;

export function IosPhoneStackPanel() {
  return (
    <div className="group relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-x-[4%] top-[14%] bottom-[18%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />

      <div className="relative mx-auto flex h-[22rem] max-w-sm items-end justify-center sm:h-[26rem]">
        <Image
          src={img("iphone-2.webp")}
          alt="Iphone 2"
          width={318}
          height={487}
          className="absolute bottom-6 left-1/2 h-auto w-44 translate-x-[-8%] rotate-[8deg] drop-shadow-xl transition duration-500 group-hover:translate-x-[2%] group-hover:rotate-[12deg] sm:w-52"
        />
        <Image
          src={img("iphone-1.webp")}
          alt="Iphone 1"
          width={318}
          height={487}
          priority
          className="absolute bottom-2 left-1/2 h-auto w-44 -translate-x-[92%] -rotate-[6deg] drop-shadow-2xl transition duration-500 group-hover:-translate-x-[102%] group-hover:-rotate-[10deg] sm:w-52"
        />
      </div>

      <div className="relative mx-auto -mt-2 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-line bg-white p-3 shadow-lg shadow-brand-700/8">
        <p className="pl-1 text-xs font-semibold text-ink">iPhone &amp; iPad · MT5</p>
        <div className="flex gap-2">
          <a href={links.mt5Android} target="_blank" rel="noopener noreferrer" className="rounded-lg transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
            <Image src={img("store-download-button.webp")} alt="Get it on Google Play" width={120} height={40} className="h-9 w-auto" />
          </a>
          <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className="rounded-lg transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
            <Image src={img("store-download-button-.webp")} alt="Download on the App Store" width={120} height={40} className="h-9 w-auto" />
          </a>
        </div>
      </div>
    </div>
  );
}
