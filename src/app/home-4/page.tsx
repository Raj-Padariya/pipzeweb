import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Home4Hero, Home4Liquidity } from "@/components/home4/Home4Hero";
import { Home4Cta, Home4Experience, Home4Statement } from "@/components/home4/Home4Sections";
import { Home4Accounts, Home4Steps, Home4Why } from "@/components/home4/Home4Interactive";
import "@/components/home4/home4.css";

export const metadata: Metadata = {
  title: "Pipze | Trade Global Markets with True STP Execution",
  description: "Trade 120+ instruments on MetaTrader 5 with spreads from 0.0 pips, leverage up to 1:500 and direct STP execution.",
};

export default function HomeV4Page() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <Home4Hero />
        <Home4Liquidity />
        <Home4Experience />
        <section className="bg-white pb-20 text-ink lg:pb-28">
          <Home4Statement />
          <Home4Steps />
        </section>
        <Home4Accounts />
        <Home4Why />
        <Home4Cta />
      </main>
      <Footer />
    </>
  );
}
