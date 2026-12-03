import Image from "next/image";
import { links } from "@/content/site";

const badgeClass =
  "inline-flex rounded-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400";

type StoreBadgesProps = {
  className?: string;
  /** Some live pages point the badges at Pipze's own Android/iOS pages instead of the stores. */
  googleHref?: string;
  appleHref?: string;
};

const linkProps = (href: string) => (href.startsWith("http") ? { href, target: "_blank", rel: "noopener noreferrer" } : { href });

export function StoreBadges({ className = "", googleHref = links.pipproApp, appleHref = links.mt5Ios }: StoreBadgesProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a {...linkProps(googleHref)} className={badgeClass}>
        <Image src="/images/platform/mt5-broker/google-play.png" alt="Get it on Google Play" width={162} height={48} className="h-11 w-auto" />
      </a>
      <a {...linkProps(appleHref)} className={badgeClass}>
        <Image src="/images/app-store.png" alt="Download on the App Store" width={162} height={48} className="h-11 w-auto" />
      </a>
    </div>
  );
}
