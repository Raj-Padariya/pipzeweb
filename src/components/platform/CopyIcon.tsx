import { copyIcons, type CopyIconName } from "@/content/platform-copy-trading";

export function CopyIcon({ name, className = "size-5" }: { name: CopyIconName; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      {copyIcons[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
