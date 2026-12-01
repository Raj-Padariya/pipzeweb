import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Home3Hero } from "@/components/home3/Home3Hero";
import { Home3Frame, Home3HowItWorks, Home3Planet, Home3Stats } from "@/components/home3/Home3Motion";
import {
  Home3Closing,
  Home3Interlude,
  Home3Ladder,
  Home3Markets,
  Home3Platform,
  Home3Programs,
  Home3WhyChoose,
} from "@/components/home3/Home3Sections";
import "@/components/home3/home3.css";

export const metadata: Metadata = {
  title: "Pipze | Trade the World with Modern Precision",
  description: "Trade forex, indices, metals, energies, futures and crypto on MetaTrader 5 with spreads from 0.0 pips and leverage up to 1:500.",
};

export default function HomeV3Page() {
  return (
    <>
      <Header />
      <main className="h3-page flex-1">
        <Home3Hero />
        <Home3Stats />
        <Home3Markets />
        <Home3HowItWorks />
        <Home3Frame />
        <Home3Programs />
        <Home3Planet />
        <Home3WhyChoose />
        <Home3Interlude />
        <Home3Ladder />
        <Home3Platform />
        <Home3Closing />
      </main>
      <Footer />
    </>
  );
}
