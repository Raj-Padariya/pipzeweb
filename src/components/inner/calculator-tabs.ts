// Shared between the calculator and the hero shortcuts: the active tool lives in the URL hash (#calc-<id>).

export const calculatorTabs = [
  { id: "forex", label: "Forex" },
  { id: "swap", label: "Swap / Interest" },
  { id: "profit", label: "Profit" },
  { id: "margin", label: "Margin" },
  { id: "pip", label: "Pip" },
  { id: "converter", label: "Currency Converter" },
  { id: "fibonacci", label: "Fibonacci" },
  { id: "position-size", label: "Position Size" },
  { id: "risk-reward", label: "Risk/Reward" },
  { id: "notional", label: "Notional Volume" },
] as const;

export type CalculatorTabId = (typeof calculatorTabs)[number]["id"];

const HASH_PREFIX = "#calc-";
const CHANGE_EVENT = "calculator-tab";

export function readCalculatorTab(): CalculatorTabId {
  const id = window.location.hash.startsWith(HASH_PREFIX) ? window.location.hash.slice(HASH_PREFIX.length) : "";
  return calculatorTabs.find((t) => t.id === id)?.id ?? "forex";
}

export function subscribeCalculatorTab(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function selectCalculatorTab(id: CalculatorTabId, scrollToCalculator = false) {
  // replaceState does not fire hashchange, so notify subscribers ourselves (and avoid the browser's jump-to-anchor).
  window.history.replaceState(null, "", `${HASH_PREFIX}${id}`);
  window.dispatchEvent(new Event(CHANGE_EVENT));
  if (scrollToCalculator) document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
