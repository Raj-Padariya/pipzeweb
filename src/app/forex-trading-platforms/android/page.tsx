import type { Metadata } from "next";
import { AndroidQrPanel } from "@/components/platform/AndroidQrPanel";
import { MobileMt5View } from "@/components/platform/MobileMt5View";
import { androidMt5 } from "@/content/platform-mobile-mt5";

export const metadata: Metadata = {
  title: "MT5 Android — Mobile Trading App | Pipze",
  description: androidMt5.heroText,
};

export default function AndroidPage() {
  return <MobileMt5View content={androidMt5} heroPanel={<AndroidQrPanel />} />;
}
