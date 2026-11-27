import type { Metadata } from "next";
import { IosPhoneStackPanel } from "@/components/platform/IosPhoneStackPanel";
import { MobileMt5View } from "@/components/platform/MobileMt5View";
import { iosMt5 } from "@/content/platform-mobile-mt5";

export const metadata: Metadata = {
  title: "MT5 iOS — Pipze App on iPhone & iPad | Pipze",
  description: iosMt5.heroText,
};

export default function IosPage() {
  return <MobileMt5View content={iosMt5} heroPanel={<IosPhoneStackPanel />} />;
}
