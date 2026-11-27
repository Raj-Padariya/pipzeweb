// Copy taken verbatim from https://www.pipze.com/forex-trading-fees/commission.
// Fixed: "Phillipines". The live page repeats the Zero Spread section twice and its "Commission by Products"
// block has no table, so it is shown once here. Every row on the live table reads "AUD $3 (round turn $6)"; kept as-is.

export const commissionHero = {
  title: "Commission",
  text: "Experience unbeatable low forex commission fees – join us and see the savings for yourself!",
};

export const whatIsCommission = {
  title: "What is Commission?",
  paragraphs: [
    "A commission is a fee that brokers charge to clients in the securities market. The exact commission fee can differ between brokers, shaped by factors, such as the asset class being traded, and the nature of the service offered.",
    "This fee structure ensures transparency and flexibility for traders in Thailand, Philippines, and other regions.",
  ],
};

export const commissionTable = {
  title: "Zero Spread Account Commission Charges",
  text: "Please refer to the following table for a full list of Zero Spread commission charges, in the denomination of your trading account.",
  byLotsTitle: "Commission by Lots",
  byLotsText:
    "We have split the table between commission per 0.01 lots and 1.00 lots to make it easier for you to calculate, depending on your trading volume.",
  columns: ["Trading Account Currency", "Commission per 1 LOT"],
};

export const COMMISSION_PER_SIDE = 3;

export const commissionRows = [
  { code: "AUD", name: "Australian Dollar" },
  { code: "USD", name: "US Dollar" },
  { code: "GBP", name: "Pound Sterling" },
  { code: "EUR", name: "Euro" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "PLN", name: "Polish Zloty" },
];
