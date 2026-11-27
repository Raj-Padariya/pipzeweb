import type { Metadata } from "next";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { DesktopTerminalView } from "@/components/platform/DesktopTerminalView";
import { MacSessionPanel } from "@/components/platform/MacSessionPanel";
import { macMt5 } from "@/content/platform-desktop-mt5";

export const metadata: Metadata = {
  title: "MT5 for Mac — Trading Terminal | Pipze",
  description: macMt5.heroText,
};

export default function MacPage() {
  return (
    <DesktopTerminalView
      content={macMt5}
      heroPanel={
        <MarketDataProvider>
          <MacSessionPanel />
        </MarketDataProvider>
      }
    />
  );
}
