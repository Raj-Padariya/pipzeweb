import type { FaqItem } from "@/components/inner/Faq";

/** Path data of the live page's inline 16×16 icons, keyed by what they show. */
export const copyIcons = {
  checkCircle: [
    "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z",
  ],
  search: [
    "M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z",
  ],
  headset: [
    "M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.366a1 1 0 0 1-.866.5h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 .866.5H11.5A1.5 1.5 0 0 0 13 12h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6a5 5 0 0 0-5-5z",
  ],
  dollar: [
    "M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.15v3.91c-1.149-.17-1.94-.8-2.135-1.585H4zm3.391-3.836c-1.043-.263-1.6-.825-1.6-1.616 0-.944.704-1.641 1.8-1.828v3.495l-.2-.05z",
  ],
  clock: [
    "M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z",
    "M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z",
  ],
  shield: [
    "M5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.777 11.777 0 0 1-2.517 2.453 7.159 7.159 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 0 1-1.048-.625 11.777 11.777 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 62.456 62.456 0 0 1 5.072.56z",
  ],
  phone: [
    "M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H5z",
    "M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  ],
  card: [
    "M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1H2zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7z",
  ],
  check: [
    "M11.354 4.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0L.146 8.854a.5.5 0 1 1 .708-.708L4 11.293l6.646-6.647a.5.5 0 0 1 .708 0z",
  ],
  shop: [
    "M2.97 1.35A1 1 0 0 1 3.73 1h8.54a1 1 0 0 1 .76.35l2.609 3.044A1.5 1.5 0 0 1 16 5.37v.255a2.375 2.375 0 0 1-4.25 1.458A2.371 2.371 0 0 1 9.875 8 2.37 2.37 0 0 1 8 7.083 2.37 2.37 0 0 1 6.125 8a2.37 2.37 0 0 1-1.875-.917A2.375 2.375 0 0 1 0 5.625V5.37a1.5 1.5 0 0 1 .361-.976l2.61-3.045z",
  ],
  laptop: ["M14.5 3a.5.5 0 0 1 .5.5V11H2V3.5a.5.5 0 0 1 .5-.5h12zm-12-1A1.5 1.5 0 0 0 1 3.5V12h15V3.5A1.5 1.5 0 0 0 14.5 2h-12z"],
  chart: ["M0 0h1v15h15v1H0V0zm14 11.5L9 6 5 10 1 6l.7-.7L5 8.6 9 4.6l5 5.5z"],
  person: [
    "M4 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-1a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm9-3a.5.5 0 0 1 .5.5v1h1a.5.5 0 0 1 0 1h-1v1a.5.5 0 0 1-1 0V6h-1a.5.5 0 0 1 0-1h1V4a.5.5 0 0 1 .5-.5zm-9 5c-2 0-4 1-4 3v2h8v-2c0-2-2-3-4-3z",
  ],
  trophy: [
    "M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5c0 .538-.012 1.05-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.3 15.1a.5.5 0 0 1-.3.9H3a.5.5 0 0 1-.3-.9l1.838-1.379c.16-.12.343-.207.537-.255L6.5 13.11v-2.173c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 1 1-1.132-5.89A33.076 33.076 0 0 1 2.5.5z",
  ],
} as const;

export type CopyIconName = keyof typeof copyIcons;

export const copyHero = {
  badge: "Most Popular Feature",
  text: "Follow top-performing master traders and automatically replicate their trades in your account. No experience needed — start earning from day one.",
  perks: ["Free to start", "No trading skills needed", "Stop anytime"],
};

export const copySteps: { title: string; text: string; icon: CopyIconName }[] = [
  { title: "Browse Master Traders", text: "Explore profiles of top-performing traders. Check their returns, win rates, risk levels, and trading style.", icon: "search" },
  { title: "Pick & Set Amount", text: 'Click "Copy" on the trader you like. Set how much you want to invest and confirm in seconds.', icon: "headset" },
  { title: "Earn Automatically", text: "Every trade they make is mirrored in your account proportionally. Sit back and watch your money work.", icon: "dollar" },
];

export type MasterTrader = {
  name: string;
  country: string;
  avatar: string;
  /** Avatar gradient from the live page. */
  color: string;
  returnVal: number;
  winVal: number;
  followersVal: number;
  rating: string;
  risk: number;
  riskText: string;
};

export const masterTraders: MasterTrader[] = [
  { name: "Rakesh Khanna", country: "Forex Pro · India", avatar: "RK", color: "linear-gradient(135deg,#5F259E,#3a1761)", returnVal: 127, winVal: 82, followersVal: 8420, rating: "4.9", risk: 3, riskText: "Medium" },
  { name: "Sarah Mitchell", country: "Gold & Indices · UK", avatar: "SM", color: "linear-gradient(135deg,#dc3545,#a02635)", returnVal: 98, winVal: 78, followersVal: 5210, rating: "4.8", risk: 2, riskText: "Low" },
  { name: "Ahmed Tariq", country: "Forex Specialist · UAE", avatar: "AT", color: "linear-gradient(135deg,#10b981,#0a7f5f)", returnVal: 76, winVal: 75, followersVal: 3890, rating: "4.7", risk: 4, riskText: "Medium-High" },
  { name: "Maria Santos", country: "Crypto & Forex · Brazil", avatar: "MS", color: "linear-gradient(135deg,#f59e0b,#d97706)", returnVal: 68, winVal: 71, followersVal: 2940, rating: "4.6", risk: 3, riskText: "Medium" },
  { name: "David Chen", country: "Indices Specialist · Singapore", avatar: "DC", color: "linear-gradient(135deg,#3b82f6,#1e40af)", returnVal: 54, winVal: 80, followersVal: 2150, rating: "4.6", risk: 2, riskText: "Low" },
  { name: "Priya Mehra", country: "Multi-Asset · India", avatar: "PM", color: "linear-gradient(135deg,#ec4899,#be185d)", returnVal: 48, winVal: 73, followersVal: 1820, rating: "4.5", risk: 3, riskText: "Medium" },
];

export const copyFeatures: { title: string; text: string; icon: CopyIconName }[] = [
  { title: "Real-Time Sync", text: "Trades mirror instantly. Zero lag between master and copier execution.", icon: "clock" },
  { title: "Risk Controls", text: "Set stop-loss, max drawdown, and copy ratio. You stay in control.", icon: "shield" },
  { title: "Verified Traders", text: "Every master trader is vetted with full transparency on track record.", icon: "checkCircle" },
  { title: "Mobile-First", text: "Manage all your copies on the go through Pipze Android & iOS apps.", icon: "phone" },
  { title: "Zero Setup Fee", text: "Start with as little as $100. Pay only a small performance fee when you profit.", icon: "card" },
  { title: "Stop Anytime", text: "Pause or unfollow a trader instantly. No lock-in periods. Full freedom.", icon: "check" },
  { title: "Multi-Asset Copy", text: "Copy trades across forex, indices, commodities, crypto, and shares.", icon: "shop" },
  { title: "Live Dashboard", text: "Track every trade, P&L, and stats in real-time on your dashboard.", icon: "laptop" },
];

export const copyApp = {
  text: "Manage your copies, track performance, and discover new master traders — all from your pocket. Available on Android with iOS launching soon.",
  points: ["One-tap copy from any master trader", "Real-time push notifications on trades", "Biometric login for security", "Live P&L tracking with charts"],
};

export const masterProgram = {
  text: "If you're a profitable trader, share your strategy and earn performance fees from every copier. Build a passive income from your trading expertise.",
  benefits: [
    { title: "10-20% Performance Fee", text: "Earn from every copier's profits", icon: "dollar" as CopyIconName },
    { title: "Build Your Audience", text: "Grow copiers and reputation", icon: "shop" as CopyIconName },
    { title: "Track Your Performance", text: "Advanced analytics dashboard", icon: "chart" as CopyIconName },
    { title: "Easy Approval Process", text: "Apply with 6 months of history", icon: "checkCircle" as CopyIconName },
  ],
  stats: [
    { value: "$8,420", label: "Top Trader's Monthly Earnings" },
    { value: "3,847", label: "Active Copiers" },
    { value: "+127%", label: "Annual Return" },
    { value: "200+", label: "Pro Traders" },
  ],
  href: "https://my.pipze.com/register?account=master-trader",
};

export const copyFaq: FaqItem[] = [
  {
    q: "What is Copy Trading on Pipze?",
    a: "Copy Trading lets you automatically replicate the trades of experienced master traders into your own account. When they buy or sell, your account does the same — proportional to your investment amount. No manual work needed.",
  },
  {
    q: "How much do I need to start?",
    a: "You can start with as little as $100. There's no minimum requirement to follow a master trader, although recommended minimums vary by trader for optimal trade replication.",
  },
  {
    q: "How are master traders selected?",
    a: "Every master trader on Pipze is verified through our 3-stage approval process: identity verification, minimum 6-month track record, and ongoing performance monitoring. We display real audited stats — no hidden numbers.",
  },
  {
    q: "What fees does Pipze charge?",
    a: "Zero setup fees. You only pay a small performance fee (typically 10-20% of profits) to your master trader, and standard Pipze spreads on trades. Losing months = no performance fee.",
  },
  {
    q: "Can I stop copying anytime?",
    a: "Yes — instantly. You can pause, unfollow, or close all open positions with one tap. No lock-in periods, no penalties. Full control stays with you.",
  },
  {
    q: "Is copy trading risky?",
    a: "All trading carries risk. Past performance doesn't guarantee future returns. However, Pipze gives you built-in risk controls — stop-loss, max drawdown, and copy ratio — to protect your capital. Always invest what you can afford to lose.",
  },
  {
    q: "How do I become a master trader?",
    a: "Apply through your Pipze dashboard. You'll need a minimum 6-month verified trading history, consistent positive returns, and pass our risk-management assessment. Approved traders earn performance fees from copiers.",
  },
];

export const copyRiskWarning =
  "Copy Trading and CFDs involve significant risk and may not be suitable for all investors. Past performance of master traders does not guarantee future results. You could lose part or all of your invested capital. Trade only with money you can afford to lose. Pipze Market Limited is committed to transparency — please read our";

export const formatCopiers = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(".0", "")}K` : String(n));
