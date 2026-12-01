// Copied verbatim from the live page https://www.pipze.com/forex-trading/instruments (its inline `categoryData`).

export type Instrument = {
  symbol: string;
  size: string;
  spread: string;
  commission: string;
  min: string;
  max: string;
  leverage: string;
  hours: string;
};

export type InstrumentCategory = {
  id: string;
  label: string;
  icon: string;
  instruments: Instrument[];
};

const FOREX_HOURS = "Mon–Thurs 00:01–23:58 Fri 00:01–23:57";
const CFD_HOURS = "Mon–Fri 01:00–23:15";
const ENERGY_HOURS = "Mon–Fri 03:00–24:00";
const SHARE_HOURS = "Mon–Fri 13:30–20:00";

// Row shorthand: symbol | contract size | spread | commission | min | max | leverage.
function rows(hours: string, list: string[]): Instrument[] {
  return list.map((row) => {
    const [symbol, size, spread, commission, min, max, leverage] = row.split("|");
    return { symbol, size, spread, commission, min, max, leverage, hours };
  });
}

export const instrumentCategories: InstrumentCategory[] = [
  {
    id: "forex",
    label: "Forex",
    icon: "/images/instruments/forex.png",
    instruments: rows(FOREX_HOURS, [
      "EUR/USD|100000|0|5|0.01|100|1:500",
      "GBP/USD|100000|0|5|0.01|100|1:500",
      "AUD/USD|100000|0|5|0.01|100|1:500",
      "NZD/USD|100000|0|5|0.01|100|1:500",
      "USD/CHF|100000|0|5|0.01|100|1:500",
      "USD/CAD|100000|0|5|0.01|100|1:500",
      "USD/JPY|100000|0|5|0.01|100|1:500",
      "AUD/CAD|100000|0|5|0.01|100|1:500",
      "AUD/CHF|100000|0|5|0.01|100|1:500",
      "AUD/JPY|100000|0|5|0.01|100|1:500",
      "AUD/NZD|100000|0|5|0.01|100|1:500",
      "CAD/CHF|100000|0|5|0.01|100|1:500",
      "CHF/JPY|100000|0|5|0.01|100|1:500",
      "GBP/CAD|100000|0|5|0.01|100|1:500",
      "GBP/CHF|100000|0|5|0.01|100|1:500",
      "GBP/NZD|100000|0|5|0.01|100|1:500",
      "CAD/JPY|100000|0|5|0.01|100|1:500",
      "NZD/CHF|100000|0|5|0.01|100|1:500",
      "EUR/NZD|100000|0|5|0.01|100|1:500",
      "GBP/AUD|100000|0|5|0.01|100|1:500",
      "EUR/GBP|100000|0|5|0.01|100|1:500",
      "EUR/CHF|100000|0|5|0.01|100|1:500",
      "EUR/JPY|100000|0|5|0.01|100|1:500",
      "GBP/JPY|100000|0|5|0.01|100|1:500",
      "EUR/CAD|100000|0|5|0.01|100|1:500",
      "EUR/AUD|100000|0|5|0.01|100|1:500",
    ]),
  },
  {
    id: "metals",
    label: "Metals",
    icon: "/images/instruments/metals.png",
    instruments: rows(CFD_HOURS, ["XAU/USD|100|0.9|5|0.01|20|1:500", "XAG/USD|5000|1.5|5|0.01|15|1:500"]),
  },
  {
    id: "indices",
    label: "Indices",
    icon: "/images/instruments/indices.png",
    instruments: rows(CFD_HOURS, [
      "AU200|1|1.2|5|0.01|1000|1:500",
      "D40|1|2.0|5|0.01|1000|1:500",
      "ES35|1|5.0|5|0.01|1000|1:500",
      "EU50|1|1.1|5|0.01|1000|1:500",
      "FR40|1|0.9|5|0.01|1000|1:500",
      "HK50|1|4.0|5|0.01|1000|1:500",
      "UK100|1|0.7|5|0.01|1000|1:500",
      "JP225|1|5.0|5|1|1000|1:500",
      "US30|1|10.0|5|0.1|1000|1:500",
      "US500|1|3.0|5|0.1|50|1:500",
      "UT100|1|0.7|5|0.1|50|1:500",
    ]),
  },
  {
    id: "energy",
    label: "Energy",
    icon: "/images/instruments/energy.png",
    // "BREBRENTNT" is exactly how the live site lists Brent; kept as-is.
    instruments: rows(ENERGY_HOURS, ["CRUDE|1000|1.0|5 USD|0.01|40|1:100", "BREBRENTNT|1000|1.0|5 USD|0.01|20|1:100", "NATGAS|10000|1.3|5 USD|0.01|20|1:100"]),
  },
  {
    id: "crypto",
    label: "Crypto",
    icon: "/images/instruments/crypto.png",
    instruments: rows(FOREX_HOURS, [
      "BTC/USD|1|1700|5 USD|0.01|10|1:5000",
      "ETH/USD|1|10|5 USD|0.01|50|1:5000",
      "LTC/USD|1|0.30|5 USD|1|20|1:5000",
      "XRP/USD|1|1.30|5 USD|10|5000|1:5000",
      "BCH/USD|1|2.10|5 USD|0.01|100|1:5000",
      "LNK/USD|1|0.11|5 USD|1|1000|1:5000",
      "ADA/USD|1|0.11|5 USD|10|1000|1:5000",
      "EOS/USD|1|0.10|5 USD|10|1000|1:5000",
      "DOG/USD|1|0.30|5 USD|10|1000|1:5000",
      "DOT/USD|1|0.30|5 USD|1|1000|1:5000",
      "XLM/USD|1|0.03|5 USD|100|10000|1:5000",
    ]),
  },
  {
    id: "shares",
    label: "Share",
    icon: "/images/instruments/shares.png",
    instruments: rows(SHARE_HOURS, [
      "Amazon|1|0.5|5 USD|1|1000|1:500",
      "Apple|1|0.5|5 USD|1|1000|1:500",
      "Coca|1|0.3|5 USD|1|1000|1:500",
      "Facebook|1|6.5|5 USD|1|1000|1:500",
      "Fedex|1|1.7|5 USD|1|1000|1:500",
      "Ford|1|0.3|5 USD|1|1000|1:500",
      "GE|1|1.1|5 USD|1|1000|1:500",
      "Hilton|1|2.0|5 USD|1|1000|1:500",
      "IBM|1|1.7|5 USD|1|1000|1:500",
      "Tesla|1|0.7|5 USD|1|1000|1:500",
      "Uber|1|0.3|5 USD|1|1000|1:500",
    ]),
  },
];

export const instrumentsPage = {
  title: "All Trading Instruments",
  intro: "Explore our extensive range of products available for you to trade.",
  disclaimer: "The 'Spread' and 'Commission' columns are provided for reference only.",
  cta: {
    title: "Open Your Forex Trading Account Today",
    text: "You are one step away from a seamless trading experience.",
  },
  steps: [
    { title: "Register", text: "Quick and easy account opening process." },
    { title: "Fund", text: "Fund your trading account with an extensive choice of deposit methods." },
    { title: "Trade", text: "Trade with spreads starting as low as 0.0 and gain access to over 1,000+ CFD instruments." },
  ],
};
