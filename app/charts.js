// Small SVG charts for Hearth & Ledger — no library, no network.
// Each builder takes plain numbers and returns an SVG string.

import { CATEGORY_COLORS } from "./data.js";

/** Escape text that lands inside an SVG label. */
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * A donut of spending by category.
 * parts: [{ category, spent }] — slices with no spend are skipped.
 */
export function donutChart(parts, size = 220) {
  const total = parts.reduce((sum, p) => sum + p.spent, 0);
  const radius = 80;
  const circ = 2 * Math.PI * radius;
  const cx = size / 2;
  const cy = size / 2;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="No spending yet"><circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#e7dfd2" stroke-width="26" /><text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="15" fill="#6b6257">No spending</text></svg>`;
  }
  let offset = 0;
  const rings = parts
    .filter((p) => p.spent > 0)
    .map((p) => {
      const frac = p.spent / total;
      const len = Math.max(frac * circ - 2, 1);
      const dash = `${len.toFixed(1)} ${(circ - len).toFixed(1)}`;
      const rot = (offset / total) * 360 - 90;
      offset += p.spent;
      return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${CATEGORY_COLORS[p.category] ?? "#999"}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="0" transform="rotate(${rot.toFixed(1)} ${cx} ${cy})"><title>${esc(p.category)}: $${p.spent.toFixed(2)}</title></circle>`;
    })
    .join("");
  const top = parts[0];
  const topPct = Math.round((top.spent / total) * 100);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category"><circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#efe8db" stroke-width="26" />${rings}<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="15" font-weight="700" fill="#22302a">${topPct}%</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="12" fill="#6b6257">${esc(top.category)}</text></svg>`;
}

/**
 * Horizontal bars: rows of { label, value, max, color, note }.
 * Used for the budget page and the month comparison.
 */
export function barRows(rows, width = 560) {
  const labelW = 132;
  const valueW = 76;
  const barW = width - labelW - valueW;
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const bars = rows
    .map((row, i) => {
      const y = 8 + i * rowH;
      const frac = row.max > 0 ? Math.min(row.value / row.max, 1) : 0;
      const w = Math.max(frac * barW, row.value > 0 ? 3 : 0);
      const over = row.value > row.max;
      return `<g><text x="0" y="${y + 15}" font-size="13" fill="#22302a">${esc(row.label)}</text><rect x="${labelW}" y="${y + 4}" width="${barW}" height="14" rx="7" fill="#efe8db" /><rect x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="14" rx="7" fill="${over ? "#b4556d" : row.color ?? "#1f4d3a"}"><title>${esc(row.label)}: ${esc(row.note ?? "")}</title></rect><text x="${labelW + barW + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="#22302a">${esc(row.note ?? "")}</text></g>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Bar chart">${bars}</svg>`;
}

/**
 * Vertical weekly bars: weeks of { label, spent }.
 */
export function weeklyBars(weeks, width = 560, height = 190) {
  const max = Math.max(...weeks.map((w) => w.spent), 1);
  const gap = 18;
  const barW = (width - gap * (weeks.length + 1)) / weeks.length;
  const base = height - 30;
  const bars = weeks
    .map((week, i) => {
      const h = Math.max((week.spent / max) * (height - 70), 2);
      const x = gap + i * (barW + gap);
      return `<g><rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="6" fill="#1f4d3a"><title>${esc(week.label)}: $${week.spent.toFixed(2)}</title></rect><text x="${(x + barW / 2).toFixed(1)}" y="${(base - h - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#22302a">$${Math.round(week.spent).toLocaleString("en-US")}</text><text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#6b6257">${esc(week.label)}</text></g>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Weekly spending">${bars}</svg>`;
}
