import type { ReactNode } from "react";

type ButtonVariant = "primary" | "white" | "glass" | "outline-light" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-gold-400 text-brand-950 shadow-[0_10px_24px_-12px_rgb(253_206_42/0.9)] hover:bg-gold-300 active:bg-gold-500",
  white: "bg-white text-brand-950 hover:bg-white/90",
  glass: "glass text-ink hover:bg-ink/10",
  "outline-light": "border border-ink/20 text-ink hover:border-ink/40 hover:bg-ink/5",
  outline: "border border-ink/20 text-ink hover:border-gold-400/60 hover:bg-gold-400/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "", arrow = true }: ButtonLinkProps) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {arrow && (
        <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
}
