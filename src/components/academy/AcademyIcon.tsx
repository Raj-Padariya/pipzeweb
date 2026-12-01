import type { ReactNode } from "react";
import type { AcademyArea } from "@/content/academy";

const paths: Record<AcademyArea["key"], ReactNode> = {
  courses: (
    <>
      <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
      <path d="M7 10.5v4.5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.5" />
      <path d="M21 8.5V14" />
    </>
  ),
  ebooks: (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13Z" />
      <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" />
      <path d="M6.5 8h2M15.5 8h2M6.5 11h2M15.5 11h2" />
    </>
  ),
  webinars: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="m10.5 8.2 3.8 2.3-3.8 2.3V8.2Z" />
      <path d="M8 20h8M12 16.5V20" />
    </>
  ),
  terminology: (
    <>
      <path d="M4 18 8 6l4 12M5.4 14h5.2" />
      <path d="M14 10h6l-6 8h6" />
    </>
  ),
};

export function AcademyIcon({ name, className = "size-6" }: { name: AcademyArea["key"]; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name]}
    </svg>
  );
}
