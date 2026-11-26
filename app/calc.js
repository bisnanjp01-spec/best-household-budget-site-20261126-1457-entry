// Totals, budget health, trends and insights for Hearth & Ledger.
//
// Every figure on the site comes from here, computed from the rows in
// data.js, so the dashboard, budget bars and reports can never disagree.

import { CATEGORIES, MONTHS } from "./data.js";

/** Money as $1,234.56 — negative amounts keep their minus sign. */
export function money(amount) {
  const sign = amount < 0 ? "-" : "";
  const value = Math.abs(amount);
  return (
    sign +
    "$" +
    value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

/** Money with no cents, for big headline figures: $6,850. */
export function moneyWhole(amount) {
  const sign = amount < 0 ? "-" : "";
  return sign + "$" + Math.abs(Math.round(amount)).toLocaleString("en-US");
}

/** Rows belonging to one month, newest first. */
export function transactionsFor(state, month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** Income received in a month. */
export function incomeFor(state, month) {
  return transactionsFor(state, month)
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
}

/** Money spent in a month, as a positive number. */
export function spentFor(state, month) {
  return transactionsFor(state, month)
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum - t.amount, 0);
}

/** Spending per category in a month, highest first. */
export function spentByCategory(state, month) {
  const totals = new Map(CATEGORIES.map((c) => [c, 0]));
  for (const t of transactionsFor(state, month)) {
    if (t.amount < 0 && totals.has(t.category)) {
      totals.set(t.category, totals.get(t.category) + -t.amount);
    }
  }
  return CATEGORIES.map((category) => ({
    category,
    spent: totals.get(category),
  })).sort((a, b) => b.spent - a.spent);
}

/** One budget row per category: spent, left, percent used, status word. */
export function budgetStatus(state, month) {
  const spent = new Map(spentByCategory(state, month).map((r) => [r.category, r.spent]));
  return CATEGORIES.map((category) => {
    const budget = state.budgets[category] ?? 0;
    const used = spent.get(category) ?? 0;
    const pct = budget > 0 ? (used / budget) * 100 : 0;
    const status = pct > 100 ? "over" : pct >= 85 ? "close" : "ok";
    return { category, budget, spent: used, left: budget - used, pct, status };
  }).sort((a, b) => b.pct - a.pct);
}

/** Share of income left unspent, as a whole percent. */
export function savingsRate(state, month) {
  const income = incomeFor(state, month);
  if (income <= 0) return 0;
  return Math.max(0, Math.round(((income - spentFor(state, month)) / income) * 100));
}

/** Weekly spending buckets inside a month, for the trend chart. */
export function weeklyTrend(state, month) {
  const weeks = [
    { label: "Week 1", from: 1, to: 7, spent: 0 },
    { label: "Week 2", from: 8, to: 14, spent: 0 },
    { label: "Week 3", from: 15, to: 21, spent: 0 },
    { label: "Week 4", from: 22, to: 31, spent: 0 },
  ];
  for (const t of transactionsFor(state, month)) {
    if (t.amount >= 0) continue;
    const day = Number(t.date.slice(8, 10));
    const week = weeks.find((w) => day >= w.from && day <= w.to);
    if (week) week.spent += -t.amount;
  }
  return weeks;
}

/** The month before the given one, from the months the books cover. */
export function previousMonth(month) {
  const index = MONTHS.indexOf(month);
  return index > 0 ? MONTHS[index - 1] : null;
}

/** Plain-language insights, computed from the real figures. */
export function insightsFor(state, month) {
  const out = [];
  const spent = spentFor(state, month);
  const prev = previousMonth(month);
  if (prev) {
    const prevSpent = spentFor(state, prev);
    const diff = spent - prevSpent;
    const pct = prevSpent > 0 ? Math.round((Math.abs(diff) / prevSpent) * 100) : 0;
    out.push({
      kind: diff <= 0 ? "good" : "watch",
      text:
        diff <= 0
          ? `You spent ${money(Math.abs(diff))} (${pct}%) less than last month. The tighter weeks are paying off.`
          : `You spent ${money(diff)} (${pct}%) more than last month. Check the categories that grew before the month ends.`,
    });
  }
  const byCat = spentByCategory(state, month);
  const top = byCat[0];
  if (top && top.spent > 0) {
    out.push({
      kind: "info",
      text: `${top.category} is your biggest spend at ${money(top.spent)} — ${Math.round(
        (top.spent / Math.max(spent, 1)) * 100,
      )}% of everything you spent.`,
    });
  }
  const over = budgetStatus(state, month).filter((b) => b.status === "over");
  if (over.length > 0) {
    out.push({
      kind: "watch",
      text: `${over.map((b) => b.category).join(" and ")} ${over.length > 1 ? "are" : "is"} over budget. Move money from a category with room, or raise the budget to match real life.`,
    });
  } else {
    const close = budgetStatus(state, month).filter((b) => b.status === "close");
    out.push({
      kind: "good",
      text:
        close.length > 0
          ? `No category is over budget. ${close.map((b) => b.category).join(" and ")} ${close.length > 1 ? "are" : "is"} close — worth a glance before the weekend.`
          : "No category is over budget, and none is even close. This month is under control.",
    });
  }
  const rate = savingsRate(state, month);
  out.push({
    kind: rate >= 20 ? "good" : "info",
    text: `Your savings rate is ${rate}%. ${rate >= 20 ? "That clears the 20% rule of thumb — the leftover is already working for your goals." : "Moving it toward 20% frees real money for your goals without cutting the fun out."}`,
  });
  const groceries = byCat.find((r) => r.category === "Groceries");
  if (groceries) {
    const shops = transactionsFor(state, month).filter(
      (t) => t.category === "Groceries" && t.amount < 0,
    ).length;
    if (shops > 0) {
      out.push({
        kind: "info",
        text: `Groceries came to ${money(groceries.spent)} across ${shops} shops — about ${money(
          groceries.spent / shops,
        )} a shop. One fewer top-up run a week is the easiest saving on this page.`,
      });
    }
  }
  return out;
}
