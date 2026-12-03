// Copy adapted from the live trading-tool pages (https://www.pipze.com/forex-market-analysis/* and /forex-trading-platforms/*).
import type { FaqItem } from "@/components/inner/Faq";
import type { IconName } from "@/components/academy/AcademyArt";

/* ---------------------------------------------------------------- instruments */

export type ToolInstrument = {
  symbol: string;
  base: string;
  quote: string;
  contract: number;
  pipSize: number;
  digits: number;
  /** Indicative price used until (or when) no live quote is available. */
  reference: number;
};

const fx = (symbol: string, reference: number): ToolInstrument => {
  const quote = symbol.slice(3, 6);
  return { symbol, base: symbol.slice(0, 3), quote, contract: 100_000, pipSize: quote === "JPY" ? 0.01 : 0.0001, digits: quote === "JPY" ? 3 : 5, reference };
};

export const toolInstruments: ToolInstrument[] = [
  fx("EURUSD", 1.09),
  fx("GBPUSD", 1.27),
  fx("USDJPY", 150.0),
  fx("AUDUSD", 0.66),
  fx("USDCAD", 1.36),
  fx("USDCHF", 0.88),
  fx("NZDUSD", 0.61),
  fx("EURGBP", 0.858),
  fx("EURJPY", 163.5),
  fx("GBPJPY", 190.5),
  { symbol: "XAUUSD", base: "XAU", quote: "USD", contract: 100, pipSize: 0.1, digits: 2, reference: 4000 },
  { symbol: "XAGUSD", base: "XAG", quote: "USD", contract: 5_000, pipSize: 0.01, digits: 3, reference: 48 },
];

export const accountCurrencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD"];
export const leverages = [10, 50, 100, 200, 500, 1000];

export const toolDisclaimer =
  "Indicative only. Reference prices and FX conversion rates are sample values for estimation and are replaced by live prices when the feed is connected. Actual figures depend on live market prices and your account terms at execution.";

/* ---------------------------------------------------------------- tools index */

export type ToolKey = "profit" | "margin" | "pip" | "trading" | "clock" | "calendar";

export const analysisTools: { key: ToolKey; icon: IconName; title: string; text: string; href: string }[] = [
  { key: "profit", icon: "dollar", title: "Profit Calculator", text: "Estimate your potential profit or loss before you enter a trade.", href: "/forex-market-analysis/calculator" },
  { key: "margin", icon: "wallet", title: "Margin Calculator", text: "Work out the required margin for your position size and leverage.", href: "/forex-trading-platforms/margin-calculator" },
  { key: "pip", icon: "target", title: "Pip Calculator", text: "Calculate pip value and total exposure for any pair and lot size.", href: "/forex-trading-platforms/pip-calculator" },
  { key: "trading", icon: "calculator", title: "Trading Calculator", text: "Calculate margin, pip value, swaps, and profit — all in one place.", href: "/forex-trading-platforms/trading-calculator" },
  { key: "clock", icon: "clock", title: "World Clock", text: "Track live forex session times across major financial centres.", href: "/forex-trading-platforms/world-clock" },
  { key: "calendar", icon: "calendar", title: "Economic Calendar", text: "Track major global events and news releases.", href: "/forex-market-analysis/calendar" },
];

/* ---------------------------------------------------------------- margin */

export const marginPage = {
  text: "Work out the required margin for your position size, leverage, and instrument — across forex and metals — before you place a trade.",
  lead: "Margin is the amount of capital required to open and hold a leveraged position.",
  formula: "Required Margin = (Lots × Contract Size × Price) ÷ Leverage",
  example:
    "For example, 1 lot of EUR/USD (100,000 units) at 1.0900 with 1:100 leverage requires $1,090 in margin. Higher leverage lowers the margin needed — but increases risk. Always trade within your means.",
};

export const marginFaqs: FaqItem[] = [
  { q: "What is margin in forex trading?", a: "Margin is the portion of your account balance set aside as collateral to open and hold a leveraged position. It is not a fee — it is released when the position is closed." },
  { q: "How does leverage affect required margin?", a: "Required margin is the position's notional value divided by leverage. At 1:100 you need 1% of the notional value; at 1:500 you need 0.2%. Higher leverage lowers the margin but magnifies both gains and losses." },
  { q: "Why is my margin in a different currency from the pair?", a: "Margin is first calculated in the pair's quote currency and then converted to your account currency at the current exchange rate, so the result always matches your deposit currency." },
  { q: "What happens if my equity falls below the required margin?", a: "Your margin level drops and you may receive a margin call. If it keeps falling, positions can be closed automatically at the stop-out level to protect your account." },
];

/* ---------------------------------------------------------------- pip */

export const pipPage = {
  text: "Instantly calculate pip value and total pip movement in your account currency — measure exposure for any lot size and currency pair before you trade.",
  lead: "A pip is the smallest standard price move. Its value depends on your lot size, the pair, and your account currency.",
  formula: "Pip Value = Pip Size × Contract Size × Lots",
  example:
    "For pairs quoted against your account currency, 1 lot (100,000 units) of EUR/USD moves $10 per pip. For pairs where the base is your account currency (e.g. USD/JPY), the result is divided by the current price. Total Value = pip value × number of pips.",
};

export const pipSizes = [
  { group: "5-digit currency pairs", size: "0.0001", note: "4th decimal" },
  { group: "3-digit pairs (JPY) and XAGUSD", size: "0.01", note: "2nd decimal" },
  { group: "XAUUSD, XBRUSD, XTIUSD", size: "0.1", note: "1st decimal" },
  { group: "Indices (except JPN225)", size: "0.1", note: "1st decimal" },
  { group: "JPN225", size: "0.0001", note: "4th decimal" },
];

export const pipFaqs: FaqItem[] = [
  { q: "What is a pip?", a: "A pip (percentage in point) is the smallest standard unit of price change for an instrument. For most currency pairs it is the 4th decimal place (0.0001); for JPY pairs it is the 2nd decimal (0.01)." },
  { q: "Why does pip value change with my account currency?", a: "A pip is worth a fixed amount of the pair's quote currency. That amount is converted into your account currency at the current rate, so it moves slightly as exchange rates change." },
  { q: "What is the difference between a pip and a point?", a: "On MT5, prices are quoted with an extra fractional digit. A point is one tenth of a pip, so a 10-point move on EUR/USD equals 1 pip." },
  { q: "How do lot sizes affect pip value?", a: "Pip value scales with volume. One standard lot is 100,000 units, a mini lot (0.1) is 10,000 units and a micro lot (0.01) is 1,000 units — so a micro lot of EUR/USD is worth about $0.10 per pip." },
];

/* ---------------------------------------------------------------- profit */

export const profitPage = {
  text: "Estimate the profit or loss of a planned order in your account currency — pick a symbol, volume, direction and your open and close prices.",
  orderDetails: [
    { term: "Symbol", text: "The trading asset you are planning to Buy or Sell. Pick from currency pairs and metals." },
    { term: "Account currency", text: "The deposit currency of your trading account. You can see it in the Current Funds section on your dashboard or on the main screen in the Pipze trading app." },
    { term: "Volume, lots", text: "The volume of one order measured in standard lots. One lot is 100,000 units of the base currency. A mini lot equals 0.1 standard lots (10,000 units) and a micro lot equals 0.01 lots (1,000 units)." },
    { term: "Direction", text: "Whether you plan to execute a Buy or Sell order. A Buy order is when you go long on rising quotes, and a Sell order is when you go short on falling quotes." },
    { term: "Open price", text: "The price you plan to open your order at." },
    { term: "Close price", text: "The price you plan to close your order at." },
  ],
  howToUse: [
    "To determine the expected profit for a planned order, choose the instrument you want to trade and your account's currency. Then set the trade volume in lots, choose whether you plan a Buy or Sell order and specify its open and close price. You will see the calculated profit or loss based on the order details.",
    "Try changing your order's trading volume and the open and close prices to determine the most profitable conditions. The calculator can help you make well-considered trades, keep your balance in check and plan your risk in advance.",
  ],
  stopLoss:
    "You can use the calculator to choose the Stop Loss and Take Profit levels for your order. Input the details of your order, determine the open price and start calculating various outcomes by changing the close price level. Choose the levels resulting in profits and losses you are comfortable with.",
  formula: "Profit = (Close − Open) × Contract Size × Lots",
};

export const profitFaqs: FaqItem[] = [
  { q: "How is profit calculated for a Sell order?", a: "For a Sell (short) order the direction is reversed: Profit = (Open − Close) × Contract Size × Lots. You profit when the close price is below the open price." },
  { q: "Does the result include spreads, commission or swaps?", a: "No. The profit calculator shows the gross result of the price move. Spreads, commission on commission-based accounts and overnight swaps are charged separately." },
  { q: "Which prices does the calculator use?", a: "Open and close prices are pre-filled with the latest live price when the feed is connected (or an indicative reference price otherwise). You can overwrite both with your own levels." },
  { q: "Can I use it to plan Stop Loss and Take Profit levels?", a: "Yes. Keep the open price fixed and change the close price to see the loss or profit at each level, then set the Stop Loss and Take Profit you are comfortable with." },
];

/* ---------------------------------------------------------------- trading calculator */

export const tradingCalcPage = {
  text: "Bridge the gap between market analysis and execution. Calculate margin, pip value, swaps, and profit — all in one place — before you trade.",
  formulas: [
    { label: "Margin", formula: "(Lots × Contract Size × Price) ÷ Leverage" },
    { label: "Pip Value", formula: "Pip Size × Contract Size × Lots" },
    { label: "Profit", formula: "(Close − Open) × Contract Size × Lots" },
    { label: "Swaps", formula: "Swap rate × Pip Value × Nights (×3 on Wednesdays)" },
  ],
  note: "Profit is adjusted for direction. Swaps are the overnight financing charge, tripled on Wednesdays.",
};

export const tradingCalcFaqs: FaqItem[] = [
  { q: "What can the trading calculator work out?", a: "It covers ten tools in one place: forex overview, swap, profit, margin, pip value, currency conversion, Fibonacci levels, position size, risk/reward and notional volume." },
  { q: "Are the results based on live prices?", a: "Yes. Results are recalculated in real time from our live price feed. They are reference values — your final figures depend on prices at execution." },
  { q: "Why is the swap tripled on Wednesdays?", a: "Positions held over Wednesday night are charged three days of swap to account for the weekend, when the market is closed but positions remain open." },
  { q: "How do I choose the right position size?", a: "Use the Position Size tool: enter your balance, the percentage you are willing to risk and your stop loss in pips, and it returns the lot size that keeps your loss within that limit." },
];

/* ---------------------------------------------------------------- world clock */

export const worldClockPage = {
  text: "Compare live local times across major financial centres and see which sessions are active. The global forex market runs continuously — this view highlights regional business-hour overlap.",
  overlapTitle: "When the market is busiest.",
  overlapText: "The biggest moves often happen when two sessions overlap — like London + New York.",
  sessionNote: "Indicative only. Sydney 22:00–07:00 · Tokyo 00:00–09:00 · London 08:00–17:00 · New York 13:00–22:00 (UTC). Actual hours shift with daylight saving time.",
};

export type MarketCity = { city: string; zone: string; tz: string; code: string; open: number; close: number };

/** Local business hours for each centre; `tz` is an IANA time zone. */
export const marketCities: MarketCity[] = [
  { city: "Sydney", zone: "AEST/AEDT", tz: "Australia/Sydney", code: "AU", open: 8, close: 17 },
  { city: "Tokyo", zone: "JST", tz: "Asia/Tokyo", code: "JP", open: 8, close: 17 },
  { city: "London", zone: "GMT/BST", tz: "Europe/London", code: "GB", open: 8, close: 17 },
  { city: "New York", zone: "EST/EDT", tz: "America/New_York", code: "US", open: 8, close: 17 },
];

/** Approximate session windows in UTC hours; `start > end` wraps past midnight. */
export const utcSessions = [
  { name: "Sydney", start: 22, end: 7 },
  { name: "Tokyo", start: 0, end: 9 },
  { name: "London", start: 8, end: 17 },
  { name: "New York", start: 13, end: 22 },
];

export const sessionOverlaps = [
  { pair: "Sydney + Tokyo", window: "00:00 – 07:00 UTC", text: "Asia-Pacific liquidity peaks. AUD, NZD and JPY pairs are the most active." },
  { pair: "Tokyo + London", window: "08:00 – 09:00 UTC", text: "A short hand-over as Europe opens; EUR/JPY and GBP/JPY often pick up." },
  { pair: "London + New York", window: "13:00 – 17:00 UTC", text: "The busiest window of the day, with the deepest liquidity in majors and gold." },
];

export const worldClockFaqs: FaqItem[] = [
  { q: "Is the forex market open 24 hours a day?", a: "Forex trades 24 hours a day, five days a week — from the Sydney open on Monday morning (Sunday evening UTC) until the New York close on Friday." },
  { q: "Which session is the most volatile?", a: "The London and New York overlap (about 13:00–17:00 UTC) usually has the highest volume and the biggest moves in major pairs and gold." },
  { q: "Why do session times change during the year?", a: "Sydney, London and New York observe daylight saving time on different dates, so their opening hours shift by an hour in UTC at different points in the year. Tokyo does not change." },
  { q: "Which time zone does the clock use?", a: "Each city card shows its own local time, calculated in your browser. The session timeline is shown in UTC so every centre can be compared on one scale." },
];

/* ---------------------------------------------------------------- economic calendar */

export const calendarPage = {
  text: "Economic calendar allows traders to track important, potentially market-moving events and assist them in anticipating when major movements will happen in the market.",
  whatIs: [
    "An economic calendar provides information about significant economic events, data releases, and announcements that can impact financial markets and economies. It lists key indicators release dates like unemployment rates, GDP growth, inflation rates, and central bank interest rate decisions, among others.",
    "Traders, investors, and analysts often refer to economic calendars to stay informed about upcoming events to gauge the overall trend and potential movements in markets.",
  ],
  note: "Sample schedule for the week. Times are shown in GMT. Actual figures appear once a release is published.",
};

export type Impact = "high" | "medium" | "low";

export type CalendarEvent = { date: string; time: string; currency: string; impact: Impact; event: string; actual?: string; forecast?: string; previous?: string };

export const impactLevels: { id: Impact; label: string; text: string }[] = [
  { id: "high", label: "High", text: "Central bank decisions, jobs, inflation and GDP — the releases most likely to move prices sharply." },
  { id: "medium", label: "Medium", text: "PMIs, retail sales and sentiment surveys that can shift short-term direction." },
  { id: "low", label: "Low", text: "Final readings and secondary data with limited expected market reaction." },
];

export const calendarEvents: CalendarEvent[] = [
  { date: "Mon, 30 Nov", time: "01:30", currency: "CNY", impact: "medium", event: "Manufacturing PMI", actual: "49.6", forecast: "49.4", previous: "49.2" },
  { date: "Mon, 30 Nov", time: "13:00", currency: "EUR", impact: "medium", event: "German Prelim CPI m/m", actual: "-0.2%", forecast: "-0.1%", previous: "0.3%" },
  { date: "Mon, 30 Nov", time: "15:00", currency: "USD", impact: "low", event: "Pending Home Sales m/m", actual: "1.4%", forecast: "0.8%", previous: "-0.6%" },
  { date: "Tue, 01 Dec", time: "00:30", currency: "AUD", impact: "low", event: "Building Approvals m/m", actual: "2.1%", forecast: "1.5%", previous: "-3.4%" },
  { date: "Tue, 01 Dec", time: "09:00", currency: "EUR", impact: "low", event: "Final Manufacturing PMI", actual: "49.8", forecast: "49.7", previous: "49.7" },
  { date: "Tue, 01 Dec", time: "10:00", currency: "EUR", impact: "high", event: "CPI Flash Estimate y/y", actual: "2.1%", forecast: "2.2%", previous: "2.1%" },
  { date: "Tue, 01 Dec", time: "15:00", currency: "USD", impact: "high", event: "ISM Manufacturing PMI", actual: "48.9", forecast: "49.2", previous: "48.7" },
  { date: "Tue, 01 Dec", time: "15:00", currency: "USD", impact: "high", event: "JOLTS Job Openings", actual: "7.32M", forecast: "7.20M", previous: "7.23M" },
  { date: "Wed, 02 Dec", time: "00:30", currency: "AUD", impact: "high", event: "GDP q/q", actual: "0.5%", forecast: "0.6%", previous: "0.6%" },
  { date: "Wed, 02 Dec", time: "09:30", currency: "GBP", impact: "medium", event: "Final Services PMI", actual: "50.5", forecast: "50.4", previous: "50.4" },
  { date: "Wed, 02 Dec", time: "13:15", currency: "USD", impact: "high", event: "ADP Non-Farm Employment Change", actual: "84K", forecast: "65K", previous: "42K" },
  { date: "Wed, 02 Dec", time: "15:00", currency: "USD", impact: "high", event: "ISM Services PMI", actual: "52.1", forecast: "51.8", previous: "52.4" },
  { date: "Wed, 02 Dec", time: "15:30", currency: "USD", impact: "medium", event: "Crude Oil Inventories", actual: "-1.8M", forecast: "-0.9M", previous: "2.6M" },
  { date: "Thu, 03 Dec", time: "07:30", currency: "CHF", impact: "medium", event: "CPI m/m", actual: "-0.1%", forecast: "0.0%", previous: "-0.3%" },
  { date: "Thu, 03 Dec", time: "10:00", currency: "EUR", impact: "medium", event: "Retail Sales m/m", forecast: "0.2%", previous: "-0.1%" },
  { date: "Thu, 03 Dec", time: "13:30", currency: "USD", impact: "medium", event: "Unemployment Claims", forecast: "224K", previous: "219K" },
  { date: "Thu, 03 Dec", time: "15:00", currency: "USD", impact: "low", event: "Factory Orders m/m", forecast: "0.4%", previous: "1.4%" },
  { date: "Fri, 04 Dec", time: "13:30", currency: "USD", impact: "high", event: "Non-Farm Employment Change", forecast: "55K", previous: "119K" },
  { date: "Fri, 04 Dec", time: "13:30", currency: "USD", impact: "high", event: "Unemployment Rate", forecast: "4.4%", previous: "4.4%" },
  { date: "Fri, 04 Dec", time: "13:30", currency: "USD", impact: "high", event: "Average Hourly Earnings m/m", forecast: "0.3%", previous: "0.2%" },
  { date: "Fri, 04 Dec", time: "13:30", currency: "CAD", impact: "high", event: "Employment Change", forecast: "5.0K", previous: "66.6K" },
  { date: "Fri, 04 Dec", time: "13:30", currency: "CAD", impact: "high", event: "Unemployment Rate", forecast: "7.0%", previous: "6.9%" },
  { date: "Fri, 04 Dec", time: "15:00", currency: "USD", impact: "medium", event: "Prelim UoM Consumer Sentiment", forecast: "52.0", previous: "51.0" },
];

export const calendarFaqs: FaqItem[] = [
  { q: "What do the impact levels mean?", a: "Impact shows how strongly a release is expected to move the related currency. High-impact events such as rate decisions, Non-Farm Payrolls and CPI often cause sharp moves and wider spreads." },
  { q: "What are actual, forecast and previous?", a: "Forecast is the market consensus before the release, Actual is the published figure, and Previous is the prior period's reading. The gap between actual and forecast usually drives the reaction." },
  { q: "How should I trade around major releases?", a: "Check the calendar before you trade, reduce position size or widen stops ahead of high-impact events, and be aware that spreads can widen and slippage can occur in the seconds after a release." },
  { q: "Which time zone does the calendar use?", a: "All event times are shown in GMT. Convert to your local time with our World Clock, which also shows which trading sessions are open." },
];

/* ---------------------------------------------------------------- news archive */

export const newsArchivePage = {
  text: "Get market analysis and stay informed about the latest news and events that influence market movements — every daily trading article in one place.",
};

/** Daily trading articles listed on pipze.com/forex-market-analysis/news, with their live article URLs. */
export const dailyArticles = [
  {
    title: "How Gulf traders Open a Forex Trading Account During the Iran War",
    excerpt: "This guide explains how GCC traders can quickly open a forex trading account during the Iran war and take advantage of high-volatility markets.",
    date: "03 Apr 2026",
    topic: "Accounts",
    href: "https://www.pipze.com/how-gulf-traders-open-a-forex-trading-account-during-the-iran-war",
  },
  {
    title: "7 Forex Trading Opportunities for GCC Traders during Iran War",
    excerpt: "The Iran war has created strong forex trading opportunities, especially for GCC traders who benefit from early regional insight.",
    date: "03 Apr 2026",
    topic: "Forex",
    href: "https://www.pipze.com/7-forex-trading-opportunities-for-gcc-traders-during-iran-war",
  },
  {
    title: "XAUUSD Price Forecast 2026 amid Middle East War Continues",
    excerpt: "Gold (XAUUSD) remains strongly bullish in 2026 as the Middle East war continues, driven by oil disruption, inflation and safe-haven demand.",
    date: "31 Mar 2026",
    topic: "Gold",
    href: "https://www.pipze.com/xauusd-price-forecast-2026-amid-middle-east-war-continues",
  },
  {
    title: "Learn how to trade XAUUSD safely during war with a clear step-by-step strategy on MT5",
    excerpt: "This guide explains how to trade XAU/USD during war using a structured, step-by-step approach on MT5, focusing on high-volatility risk control.",
    date: "31 Mar 2026",
    topic: "Gold",
    href: "https://www.pipze.com/learn-how-to-trade-xauusd-safely-during-war-with-a-clear-step-by-step-strategy-on-mt5",
  },
];
