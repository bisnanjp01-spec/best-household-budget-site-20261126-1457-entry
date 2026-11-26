// Router and event wiring for Hearth & Ledger.
//
// Hash routes: #/ dashboard, #/transactions, #/budget, #/goals, #/reports.
// The month switcher lives in the header and re-renders the current page.

import { CATEGORIES, MONTHS, MONTH_NAMES, loadState, nextId, resetState, saveState } from "./data.js";
import {
  renderBudget,
  renderDashboard,
  renderGoals,
  renderReports,
  renderTransactions,
} from "./views.js";

let state = loadState();
let filter = { category: "All", query: "" };
let refocusSearch = false;

const page = document.getElementById("page");
const monthLabel = document.getElementById("month-label");

function currentRoute() {
  const hash = window.location.hash || "#/";
  if (hash.startsWith("#/transactions")) return "transactions";
  if (hash.startsWith("#/budget")) return "budget";
  if (hash.startsWith("#/goals")) return "goals";
  if (hash.startsWith("#/reports")) return "reports";
  return "dashboard";
}

function setActiveNav(route) {
  for (const link of document.querySelectorAll(".nav a")) {
    const href = link.getAttribute("href");
    const isActive =
      (route === "dashboard" && href === "#/") ||
      (route !== "dashboard" && href === "#/" + route);
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function bindTransactionsForm() {
  const form = document.getElementById("add-tx");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get("amount"));
    const kind = data.get("kind");
    const category = data.get("category");
    if (!Number.isFinite(amount) || amount <= 0) return;
    const tx = {
      id: nextId("u"),
      date: String(data.get("date") || state.month + "-01"),
      desc: String(data.get("desc") || "Untitled").trim().slice(0, 80) || "Untitled",
      category: kind === "in" ? "Income" : category,
      amount: kind === "in" ? amount : -amount,
    };
    state.transactions.push(tx);
    saveState(state);
    form.reset();
    render();
  });
  const categorySelect = document.getElementById("filter-category");
  const queryInput = document.getElementById("filter-query");
  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      filter.category = categorySelect.value;
      render();
    });
  }
  if (queryInput) {
    queryInput.addEventListener("input", () => {
      filter.query = queryInput.value.trim().toLowerCase();
      render();
    });
    // After a re-render while searching, put the caret back where it was.
    if (refocusSearch) {
      queryInput.focus();
      queryInput.setSelectionRange(queryInput.value.length, queryInput.value.length);
    }
  }
}

function bindBudgetForm() {
  const form = document.getElementById("budget-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    for (const category of CATEGORIES) {
      const value = Number(data.get("budget-" + category));
      if (Number.isFinite(value) && value >= 0) state.budgets[category] = value;
    }
    saveState(state);
    render();
  });
}

function bindGoalForm() {
  const form = document.getElementById("add-goal");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const target = Number(data.get("target"));
    const saved = Number(data.get("saved")) || 0;
    const name = String(data.get("name") || "").trim().slice(0, 60);
    if (!name || !Number.isFinite(target) || target <= 0) return;
    state.goals.push({
      id: nextId("g"),
      name,
      note: "Added by the household.",
      target,
      saved: Math.max(0, Math.min(saved, target)),
    });
    saveState(state);
    render();
  });
}

function render() {
  const route = currentRoute();
  refocusSearch = document.activeElement !== null && document.activeElement.id === "filter-query";
  monthLabel.textContent = MONTH_NAMES[state.month] ?? state.month;
  setActiveNav(route);
  if (route === "transactions") page.innerHTML = renderTransactions(state, state.month, filter);
  else if (route === "budget") page.innerHTML = renderBudget(state, state.month);
  else if (route === "goals") page.innerHTML = renderGoals(state);
  else if (route === "reports") page.innerHTML = renderReports(state, state.month);
  else page.innerHTML = renderDashboard(state, state.month);
  bindTransactionsForm();
  bindBudgetForm();
  bindGoalForm();
  document.title =
    route === "dashboard"
      ? "Hearth & Ledger — Household Budget"
      : `Hearth & Ledger — ${route.charAt(0).toUpperCase() + route.slice(1)}`;
}

function shiftMonth(direction) {
  const index = MONTHS.indexOf(state.month);
  const next = index + direction;
  if (next >= 0 && next < MONTHS.length) {
    state.month = MONTHS[next];
    saveState(state);
    render();
  }
}

document.getElementById("prev-month").addEventListener("click", () => shiftMonth(-1));
document.getElementById("next-month").addEventListener("click", () => shiftMonth(1));

document.getElementById("reset-books").addEventListener("click", () => {
  state = resetState();
  filter = { category: "All", query: "" };
  render();
});

page.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.getAttribute("data-action");
  if (action === "delete-tx") {
    const id = button.getAttribute("data-id");
    state.transactions = state.transactions.filter((t) => t.id !== id);
    saveState(state);
    render();
  } else if (action === "goal-add") {
    const goal = state.goals.find((g) => g.id === button.getAttribute("data-id"));
    if (!goal) return;
    goal.saved = Math.min(goal.target, goal.saved + Number(button.getAttribute("data-amount")));
    saveState(state);
    render();
  }
});

window.addEventListener("hashchange", render);

render();
