import type { Metadata } from "next";
import { DesktopTerminalView } from "@/components/platform/DesktopTerminalView";
import { WindowsDownloadPanel } from "@/components/platform/WindowsDownloadPanel";
import { windowsMt5 } from "@/content/platform-desktop-mt5";

export const metadata: Metadata = {
  title: "MT5 for Windows — Trading Terminal | Pipze",
  description: windowsMt5.heroText,
};

export default function WindowsPage() {
  return <DesktopTerminalView content={windowsMt5} heroPanel={<WindowsDownloadPanel />} />;
}
