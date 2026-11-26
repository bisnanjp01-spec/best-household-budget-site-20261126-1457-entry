# Hearth & Ledger — a household budget site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/bisnanjp01-spec/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/bisnanjp01-spec/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

A working household budget site for one family — the Marlowes — built as plain
static files under `app/` with no build step and no network requests. Open
`app/index.html` from any static server and it just works, on desktop and on a
phone.

## What it does

- **Dashboard** — this month at a glance: income, spending, money left, savings
  rate, a spending donut, budget alerts, goal progress and recent transactions.
- **Transactions** — every transaction for the month, filterable by category,
  searchable, with a working add-transaction form and delete buttons.
- **Budget** — one bar per category: spent against the monthly budget, with
  editable budget amounts.
- **Goals** — savings goals with progress bars, one-tap contributions and a
  create-a-goal form.
- **Reports** — October vs November comparison, weekly spending trend and
  plain-language insights computed from the real figures.
- **Month switcher** — flip between October and November 2026; every page
  follows the selected month.

All data lives in the browser (`localStorage`): add a transaction, change a
budget or fund a goal and the figures update everywhere at once. The seed data
is the Marlowe household's real-looking October and November 2026 books.

## Run it

```sh
# any static server with app/ at its root, for example:
python3 -m http.server 8080 --directory app
# then open http://localhost:8080/
```

## Layout

- `app/index.html` — page shell, navigation and month switcher
- `app/style.css` — all styling
- `app/data.js` — seed household data and browser persistence
- `app/calc.js` — totals, budget status, trends and insights
- `app/charts.js` — SVG donut and bar charts
- `app/views.js` — the five page renderers
- `app/main.js` — router and event wiring
- `main.ts` — entrypoint: copies `app/` and `screenshots/` to the output
  directory and writes `dossier.json`
- `screenshots/` — screenshots of the site itself

## License

MIT — see `LICENSE`.
