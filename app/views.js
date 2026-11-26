// Page renderers for Hearth & Ledger.
//
// Each render function takes the state and the selected month and returns
// an HTML string. Nothing here writes to the books — forms and buttons are
// wired up by main.js after the HTML lands on the page.

import { CATEGORIES, CATEGORY_COLORS, MONTH_NAMES } from "./data.js";
import {
  budgetStatus,
  incomeFor,
  insightsFor,
  money,
  moneyWhole,
  previousMonth,
  savingsRate,
  spentByCategory,
  spentFor,
  transactionsFor,
  weeklyTrend,
} from "./calc.js";
import { barRows, donutChart, weeklyBars } from "./charts.js";

/** Escape text the household typed, before it joins the page. */
export function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>`;
}

function categoryDot(category) {
  const color = CATEGORY_COLORS[category] ?? "#999";
  return `<span class="dot" style="background:${color}"></span>`;
}

function txRow(t, withDelete) {
  const day = t.date.slice(8, 10);
  const monthShort = t.date.slice(5, 7);
  const isIncome = t.amount > 0;
  return `<li class="tx">
    <span class="tx-date"><strong>${day}</strong><span>${monthShort}</span></span>
    <span class="tx-main"><span class="tx-desc">${esc(t.desc)}</span><span class="tx-cat">${categoryDot(t.category)}${esc(t.category)}</span></span>
    <span class="tx-amount ${isIncome ? "in" : "out"}">${isIncome ? "+" : "−"}${money(Math.abs(t.amount))}</span>
    ${withDelete ? `<button class="icon-btn" data-action="delete-tx" data-id="${esc(t.id)}" title="Delete this transaction" aria-label="Delete ${esc(t.desc)}">×</button>` : ""}
  </li>`;
}

/** Dashboard: the month at a glance. */
export function renderDashboard(state, month) {
  const income = incomeFor(state, month);
  const spent = spentFor(state, month);
  const left = income - spent;
  const rate = savingsRate(state, month);
  const byCat = spentByCategory(state, month);
  const budgets = budgetStatus(state, month);
  const over = budgets.filter((b) => b.status === "over");
  const close = budgets.filter((b) => b.status === "close");
  const recent = transactionsFor(state, month).slice(0, 6);
  const incomeRows = transactionsFor(state, month).filter((t) => t.amount > 0).length;
  const spendRows = transactionsFor(state, month).filter((t) => t.amount < 0).length;
  const goals = state.goals;
  const goalsSaved = goals.reduce((s, g) => s + g.saved, 0);
  const goalsTarget = goals.reduce((s, g) => s + g.target, 0);

  const alerts =
    over.length > 0
      ? `<div class="alert bad"><strong>${over.map((b) => esc(b.category)).join(", ")} over budget.</strong> ${over
          .map((b) => `${esc(b.category)} is ${money(b.spent - b.budget)} past its ${money(b.budget)} budget.`)
          .join(" ")}</div>`
      : close.length > 0
        ? `<div class="alert warn"><strong>Almost there:</strong> ${close
            .map((b) => `${esc(b.category)} has ${money(b.left)} left of ${money(b.budget)}`)
            .join("; ")}.</div>`
        : `<div class="alert good"><strong>All budgets on track.</strong> Every category is inside its budget with room to spare.</div>`;

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">The Marlowe household · ${esc(MONTH_NAMES[month])}</p>
      <h1>Your money, <em>at a glance.</em></h1>
      <p class="lede">Income in, spending out, and what is left for the things that matter — all from the same books, updated the moment you add a transaction.</p>
    </div>
    <div class="hero-card">
      <span class="label">Money left this month</span>
      <strong class="big">${moneyWhole(left)}</strong>
      <span class="label">of ${moneyWhole(income)} income · ${rate}% saved</span>
      <a class="btn" href="#/transactions">Add a transaction</a>
    </div>
  </section>

  <section class="stat-grid">
    <div class="stat"><span class="label">Income</span><strong>${moneyWhole(income)}</strong><span class="sub">${incomeRows} paydays &amp; jobs</span></div>
    <div class="stat"><span class="label">Spent</span><strong>${moneyWhole(spent)}</strong><span class="sub">${spendRows} purchases</span></div>
    <div class="stat"><span class="label">Left to save</span><strong>${moneyWhole(left)}</strong><span class="sub">savings rate ${rate}%</span></div>
    <div class="stat"><span class="label">Goals funded</span><strong>${moneyWhole(goalsSaved)}</strong><span class="sub">of ${moneyWhole(goalsTarget)} target</span></div>
  </section>

  ${alerts}

  <section class="two-col">
    <div class="card">
      ${sectionHead("Where it went", "Spending by category, " + MONTH_NAMES[month].toLowerCase() + ".")}
      <div class="donut-wrap">${donutChart(byCat)}
        <ul class="legend">${byCat
          .filter((r) => r.spent > 0)
          .map(
            (r) =>
              `<li>${categoryDot(r.category)}<span>${esc(r.category)}</span><strong>${money(r.spent)}</strong></li>`,
          )
          .join("")}</ul>
      </div>
      <a class="text-link" href="#/budget">See every budget →</a>
    </div>
    <div class="card">
      ${sectionHead("Recent transactions", "The latest money in and out.")}
      <ul class="tx-list">${recent.map((t) => txRow(t, false)).join("")}</ul>
      <a class="text-link" href="#/transactions">All transactions →</a>
    </div>
  </section>

  <section class="card">
    ${sectionHead("Goals on the move", "What the leftover is building toward.")}
    <div class="goal-strip">${goals
      .map((g) => {
        const pct = Math.min(Math.round((g.saved / g.target) * 100), 100);
        return `<div class="goal-mini"><div class="goal-top"><strong>${esc(g.name)}</strong><span>${moneyWhole(g.saved)} of ${moneyWhole(g.target)}</span></div><div class="bar"><span style="width:${pct}%"></span></div><span class="sub">${pct}% funded</span></div>`;
      })
      .join("")}</div>
    <a class="text-link" href="#/goals">Open goals →</a>
  </section>`;
}

/** Transactions: filterable list plus the add form. */
export function renderTransactions(state, month, filter) {
  const all = transactionsFor(state, month);
  const shown = all.filter(
    (t) =>
      (filter.category === "All" || t.category === filter.category) &&
      (filter.query === "" ||
        t.desc.toLowerCase().includes(filter.query) ||
        t.category.toLowerCase().includes(filter.query)),
  );
  const spentShown = shown.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const incomeShown = shown.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);

  return `
  ${sectionHead("Transactions", `${all.length} rows in ${MONTH_NAMES[month]}. Filter them, search them, add your own — the totals follow at once.`)}
  <section class="card">
    <form id="add-tx" class="tx-form">
      <h3>Add a transaction</h3>
      <div class="form-grid">
        <label>Date<input type="date" name="date" value="${month}-26" required></label>
        <label>Description<input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>
        <label>Category<select name="category">${CATEGORIES.map((c) => `<option>${esc(c)}</option>`).join("")}<option>Income</option></select></label>
        <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
        <label>Type<select name="kind"><option value="out">Spending</option><option value="in">Income</option></select></label>
      </div>
      <button class="btn" type="submit">Add to the books</button>
      <p class="form-note">Saved in this browser only — nothing leaves your device.</p>
    </form>
  </section>
  <section class="card">
    <div class="filter-row">
      <label>Category
        <select id="filter-category">
          <option ${filter.category === "All" ? "selected" : ""}>All</option>
          ${CATEGORIES.map((c) => `<option ${filter.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
          <option ${filter.category === "Income" ? "selected" : ""}>Income</option>
        </select>
      </label>
      <label>Search
        <input id="filter-query" type="search" placeholder="Search description…" value="${esc(filter.query)}">
      </label>
      <span class="filter-total">${shown.length} shown · <strong class="out">${money(spentShown)} out</strong> · <strong class="in">${money(incomeShown)} in</strong></span>
    </div>
    <ul class="tx-list">${shown.length > 0 ? shown.map((t) => txRow(t, true)).join("") : `<li class="empty">Nothing matches that filter. Try another category or clear the search.</li>`}</ul>
  </section>`;
}

/** Budget: one bar per category, editable amounts. */
export function renderBudget(state, month) {
  const rows = budgetStatus(state, month);
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  return `
  ${sectionHead("Budget", `Planned spending for ${MONTH_NAMES[month]}: ${moneyWhole(totalBudget)} across ${CATEGORIES.length} categories. ${moneyWhole(totalSpent)} spent so far.`)}
  <section class="card">
    <form id="budget-form">
      ${rows
        .map(
          (r) => `<div class="budget-row">
        <div class="budget-head"><span class="budget-name">${categoryDot(r.category)}${esc(r.category)}</span>
        <span class="budget-figures"><strong>${money(r.spent)}</strong> of <label class="budget-edit">$<input type="number" name="budget-${esc(r.category)}" value="${r.budget}" min="0" step="1" aria-label="Budget for ${esc(r.category)}"></label></span></div>
        <div class="bar ${r.status}"><span style="width:${Math.min(r.pct, 100).toFixed(1)}%"></span></div>
        <span class="sub">${r.pct.toFixed(0)}% used · ${r.left >= 0 ? `${money(r.left)} left` : `${money(-r.left)} over`}</span>
      </div>`,
        )
        .join("")}
      <div class="form-actions"><button class="btn" type="submit">Save budgets</button><span class="form-note">Budgets update everywhere — dashboard alerts included.</span></div>
    </form>
  </section>
  <section class="card tip">
    <h3>How the Marlowes budget</h3>
    <p>Rent is fixed, groceries are the flexible one: one big weekly shop and a single top-up beats five small runs. Dining out gets its own small pot so a pizza night never quietly eats the grocery money. Anything left at month's end goes straight to the emergency fund.</p>
  </section>`;
}

/** Goals: savings targets with contributions and a create form. */
export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const overall = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;
  return `
  ${sectionHead("Goals", `${moneyWhole(totalSaved)} saved toward ${moneyWhole(totalTarget)} — ${overall}% of the way there across ${state.goals.length} goals.`)}
  <section class="goal-grid">
    ${state.goals
      .map((g) => {
        const pct = Math.min(Math.round((g.saved / g.target) * 100), 100);
        const left = g.target - g.saved;
        return `<article class="card goal-card">
        <h3>${esc(g.name)}</h3>
        <p class="sub">${esc(g.note)}</p>
        <div class="goal-figures"><strong>${moneyWhole(g.saved)}</strong><span>of ${moneyWhole(g.target)}</span></div>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <span class="sub">${pct}% funded · ${left > 0 ? `${moneyWhole(left)} to go` : "Fully funded — well done!"}</span>
        <div class="goal-actions">
          <button class="btn small" data-action="goal-add" data-id="${esc(g.id)}" data-amount="25">+ $25</button>
          <button class="btn small" data-action="goal-add" data-id="${esc(g.id)}" data-amount="50">+ $50</button>
          <button class="btn small" data-action="goal-add" data-id="${esc(g.id)}" data-amount="100">+ $100</button>
        </div>
      </article>`;
      })
      .join("")}
  </section>
  <section class="card">
    <form id="add-goal" class="goal-form">
      <h3>Start a new goal</h3>
      <div class="form-grid">
        <label>Goal name<input type="text" name="name" placeholder="e.g. New bikes for the kids" maxlength="60" required></label>
        <label>Target ($)<input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
        <label>Already saved ($)<input type="number" name="saved" min="0" step="1" value="0"></label>
      </div>
      <button class="btn" type="submit">Create goal</button>
    </form>
  </section>`;
}

/** Reports: month comparison, weekly trend, insights. */
export function renderReports(state, month) {
  const prev = previousMonth(month);
  const income = incomeFor(state, month);
  const spent = spentFor(state, month);
  const weeks = weeklyTrend(state, month);
  const byCat = spentByCategory(state, month);
  const maxCat = Math.max(...byCat.map((r) => r.spent), 1);
  const insights = insightsFor(state, month);

  const compare = prev
    ? `<div class="card">
      ${sectionHead("This month vs last", `${MONTH_NAMES[month]} against ${MONTH_NAMES[prev]}.`)}
      ${barRows(
        [
          { label: "Income", value: income, max: Math.max(income, incomeFor(state, prev)), color: "#1f4d3a", note: moneyWhole(income) },
          { label: "Last month", value: incomeFor(state, prev), max: Math.max(income, incomeFor(state, prev)), color: "#b9c4b5", note: moneyWhole(incomeFor(state, prev)) },
          { label: "Spending", value: spent, max: Math.max(spent, spentFor(state, prev)), color: "#c96f3f", note: moneyWhole(spent) },
          { label: "Last month", value: spentFor(state, prev), max: Math.max(spent, spentFor(state, prev)), color: "#d8cbb8", note: moneyWhole(spentFor(state, prev)) },
        ],
        560,
      )}
      <p class="sub">Income ${income >= incomeFor(state, prev) ? "up" : "down"} ${money(Math.abs(income - incomeFor(state, prev)))} on last month; spending ${spent <= spentFor(state, prev) ? "down" : "up"} ${money(Math.abs(spent - spentFor(state, prev)))}.</p>
    </div>`
    : "";

  return `
  ${sectionHead("Reports", `What ${MONTH_NAMES[month]} actually looked like — compared, trended and explained in plain words.`)}
  <section class="two-col">
    <div class="card">
      ${sectionHead("Spending by category", "Biggest first.")}
      ${barRows(byCat.map((r) => ({ label: r.category, value: r.spent, max: maxCat, color: CATEGORY_COLORS[r.category], note: money(r.spent) })), 560)}
    </div>
    <div class="card">
      ${sectionHead("Spending through the month", "Which weeks ran hot.")}
      ${weeklyBars(weeks)}
      <p class="sub">Week 1 carries the rent, so it always leads. Watch weeks 2–4: a flat line there means the budget is holding.</p>
    </div>
  </section>
  ${compare}
  <section class="card">
    ${sectionHead("What this means", "Five things worth knowing from your own numbers.")}
    <ul class="insights">${insights.map((i) => `<li class="insight ${i.kind}">${esc(i.text)}</li>`).join("")}</ul>
  </section>`;
}
