// Seed data and browser persistence for Hearth & Ledger.
//
// One household, the Marlowes: two adults, two kids, one shared pot.
// Amounts are dollars. Expenses are negative, income is positive.
// Everything the site shows is computed from these rows, so the figures
// on every page always agree with each other.

export const CATEGORIES = [
  "Housing",
  "Groceries",
  "Dining Out",
  "Transport",
  "Utilities",
  "Kids & School",
  "Health",
  "Fun & Treats",
];

export const CATEGORY_COLORS = {
  Housing: "#1f4d3a",
  Groceries: "#4a7c59",
  "Dining Out": "#c96f3f",
  Transport: "#3f6d8e",
  Utilities: "#8a7ca8",
  "Kids & School": "#d9a441",
  Health: "#b4556d",
  "Fun & Treats": "#7ba7a0",
};

export const MONTHS = ["2026-10", "2026-11"];

export const MONTH_NAMES = {
  "2026-10": "October 2026",
  "2026-11": "November 2026",
};

export const DEFAULT_BUDGETS = {
  Housing: 1850,
  Groceries: 720,
  "Dining Out": 260,
  Transport: 340,
  Utilities: 310,
  "Kids & School": 420,
  Health: 180,
  "Fun & Treats": 220,
};

const SEED_TRANSACTIONS = [
  // ---- October 2026 ----
  { id: "o01", date: "2026-10-01", desc: "Rent — Maple Court Apt 4B", category: "Housing", amount: -1850 },
  { id: "o02", date: "2026-10-01", desc: "Maya salary — Northwind Studio", category: "Income", amount: 4200 },
  { id: "o03", date: "2026-10-03", desc: "GreenMart weekly shop", category: "Groceries", amount: -158.4 },
  { id: "o04", date: "2026-10-04", desc: "Electric bill — City Power", category: "Utilities", amount: -134.2 },
  { id: "o05", date: "2026-10-05", desc: "Bus passes — Maya & Jordan", category: "Transport", amount: -96 },
  { id: "o06", date: "2026-10-06", desc: "School lunch top-up — Leo & Nora", category: "Kids & School", amount: -85 },
  { id: "o07", date: "2026-10-08", desc: "Jordan freelance — bakery branding", category: "Income", amount: 1300 },
  { id: "o08", date: "2026-10-09", desc: "GreenMart weekly shop", category: "Groceries", amount: -171.65 },
  { id: "o09", date: "2026-10-10", desc: "Petrol — Shell", category: "Transport", amount: -61.2 },
  { id: "o10", date: "2026-10-11", desc: "Water bill", category: "Utilities", amount: -58.9 },
  { id: "o11", date: "2026-10-12", desc: "Kids swimming lessons", category: "Kids & School", amount: -120 },
  { id: "o12", date: "2026-10-14", desc: "Takeaway Thai night", category: "Dining Out", amount: -44.5 },
  { id: "o13", date: "2026-10-15", desc: "Internet — Fiber 200", category: "Utilities", amount: -59 },
  { id: "o14", date: "2026-10-16", desc: "GreenMart weekly shop", category: "Groceries", amount: -149.3 },
  { id: "o15", date: "2026-10-17", desc: "Jordan freelance — menu design", category: "Income", amount: 1200 },
  { id: "o16", date: "2026-10-18", desc: "Car insurance — monthly", category: "Transport", amount: -112 },
  { id: "o17", date: "2026-10-19", desc: "Dentist check — Nora", category: "Health", amount: -65 },
  { id: "o18", date: "2026-10-21", desc: "New winter jackets — kids", category: "Kids & School", amount: -148 },
  { id: "o19", date: "2026-10-22", desc: "GreenMart weekly shop", category: "Groceries", amount: -162.75 },
  { id: "o20", date: "2026-10-23", desc: "Lunch out — Maya & team", category: "Dining Out", amount: -39.8 },
  { id: "o21", date: "2026-10-24", desc: "Cinema — family film", category: "Fun & Treats", amount: -52 },
  { id: "o22", date: "2026-10-25", desc: "Pharmacy — vitamins", category: "Health", amount: -28.4 },
  { id: "o23", date: "2026-10-27", desc: "Train tickets — visit Gran", category: "Transport", amount: -54.6 },
  { id: "o24", date: "2026-10-28", desc: "GreenMart top-up shop", category: "Groceries", amount: -74.2 },
  { id: "o25", date: "2026-10-29", desc: "Streaming & music", category: "Fun & Treats", amount: -28.98 },
  { id: "o26", date: "2026-10-30", desc: "Birthday gift — Gran", category: "Fun & Treats", amount: -42 },
  // ---- November 2026 ----
  { id: "n01", date: "2026-11-01", desc: "Rent — Maple Court Apt 4B", category: "Housing", amount: -1850 },
  { id: "n02", date: "2026-11-01", desc: "Maya salary — Northwind Studio", category: "Income", amount: 4200 },
  { id: "n03", date: "2026-11-02", desc: "GreenMart weekly shop", category: "Groceries", amount: -142.6 },
  { id: "n04", date: "2026-11-03", desc: "Electric bill — City Power", category: "Utilities", amount: -128.4 },
  { id: "n05", date: "2026-11-03", desc: "Bus passes — Maya & Jordan", category: "Transport", amount: -96 },
  { id: "n06", date: "2026-11-04", desc: "School lunch top-up — Leo & Nora", category: "Kids & School", amount: -85 },
  { id: "n07", date: "2026-11-05", desc: "Pharmacy — cold medicine", category: "Health", amount: -32.5 },
  { id: "n08", date: "2026-11-06", desc: "Takeaway pizza night", category: "Dining Out", amount: -38.75 },
  { id: "n09", date: "2026-11-07", desc: "Jordan freelance — logo pack", category: "Income", amount: 1450 },
  { id: "n10", date: "2026-11-08", desc: "GreenMart weekly shop", category: "Groceries", amount: -168.2 },
  { id: "n11", date: "2026-11-09", desc: "Petrol — Shell", category: "Transport", amount: -54.3 },
  { id: "n12", date: "2026-11-10", desc: "Water bill", category: "Utilities", amount: -64.1 },
  { id: "n13", date: "2026-11-11", desc: "Kids swimming lessons", category: "Kids & School", amount: -120 },
  { id: "n14", date: "2026-11-12", desc: "Cinema — family film", category: "Fun & Treats", amount: -46 },
  { id: "n15", date: "2026-11-13", desc: "Internet — Fiber 200", category: "Utilities", amount: -59 },
  { id: "n16", date: "2026-11-14", desc: "Jordan freelance — site fixes", category: "Income", amount: 1200 },
  { id: "n17", date: "2026-11-15", desc: "GreenMart weekly shop", category: "Groceries", amount: -155.8 },
  { id: "n18", date: "2026-11-16", desc: "Lunch out — Maya & team", category: "Dining Out", amount: -42.1 },
  { id: "n19", date: "2026-11-17", desc: "Car insurance — monthly", category: "Transport", amount: -112 },
  { id: "n20", date: "2026-11-18", desc: "Dentist check — Leo", category: "Health", amount: -75 },
  { id: "n21", date: "2026-11-19", desc: "New school shoes — Leo", category: "Kids & School", amount: -68.9 },
  { id: "n22", date: "2026-11-20", desc: "Bakery & café — Saturday", category: "Dining Out", amount: -27.4 },
  { id: "n23", date: "2026-11-21", desc: "GreenMart weekly shop", category: "Groceries", amount: -131.45 },
  { id: "n24", date: "2026-11-22", desc: "Phone top-up — Jordan", category: "Utilities", amount: -35 },
  { id: "n25", date: "2026-11-23", desc: "Board games night snacks", category: "Fun & Treats", amount: -24.6 },
  { id: "n26", date: "2026-11-24", desc: "Train tickets — visit Gran", category: "Transport", amount: -58.75 },
  { id: "n27", date: "2026-11-24", desc: "Streaming & music", category: "Fun & Treats", amount: -28.98 },
  { id: "n28", date: "2026-11-25", desc: "GreenMart top-up shop", category: "Groceries", amount: -86.3 },
  { id: "n29", date: "2026-11-25", desc: "Haircuts — Leo & Nora", category: "Kids & School", amount: -52 },
  { id: "n30", date: "2026-11-26", desc: "Takeaway noodles", category: "Dining Out", amount: -31.2 },
  { id: "n31", date: "2026-11-26", desc: "Winter coats — Leo & Nora", category: "Kids & School", amount: -145 },
];

const SEED_GOALS = [
  { id: "g1", name: "Emergency fund", note: "Six months of rent, for the what-ifs.", target: 10000, saved: 6400 },
  { id: "g2", name: "Summer road trip", note: "Two weeks down the coast, July 2027.", target: 3200, saved: 1450 },
  { id: "g3", name: "New water heater", note: "The old one rattles every morning.", target: 900, saved: 620 },
];

const STORAGE_KEY = "hearth-ledger-v1";

function seedState() {
  return {
    month: "2026-11",
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...DEFAULT_BUDGETS },
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

function isValidState(value) {
  return (
    value &&
    Array.isArray(value.transactions) &&
    value.budgets &&
    Array.isArray(value.goals) &&
    typeof value.month === "string"
  );
}

/** Load the household books from the browser, or the seed books on first run. */
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidState(parsed)) return parsed;
    }
  } catch (err) {
    // A damaged save falls back to the seed books.
  }
  return seedState();
}

/** Save the household books in the browser. Nothing leaves the device. */
export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Private mode or a full store: the page still works for the session.
  }
}

/** Restore the seed books, wiping any edits made in the browser. */
export function resetState() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

let counter = 1000;

/** A fresh id for a row the household adds. */
export function nextId(prefix) {
  counter += 1;
  return prefix + String(counter) + String(Date.now() % 100000);
}
