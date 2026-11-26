// charts.js — small SVG chart builders. No library, no network, pure strings.
const PALETTE = ["#4cc2ff", "#ff6b6b", "#ffd166", "#7ee081", "#c792ea", "#ff9f6e"];

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += s) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  const a = Math.abs(v);
  if (a >= 1000) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart: labels (years), values, one series.
export function lineChart(labels, values, { color = "#4cc2ff", height = 180, ymin = null, ymax = null, unit = "" } = {}) {
  const W = 560, H = height, P = { l: 46, r: 12, t: 10, b: 26 };
  let lo = ymin ?? Math.min(...values), hi = ymax ?? Math.max(...values);
  if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
  const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
  const x = i => P.l + (i * (W - P.l - P.r)) / (labels.length - 1);
  const y = v => P.t + (1 - (v - lo) / (hi - lo)) * (H - P.t - P.b);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${P.l},${y(lo)} ` + pts + ` ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  const ticks = niceTicks(lo, hi, 4).filter(t => t >= lo - 1e-9 && t <= hi + 1e-9);
  let g = "";
  for (const t of ticks) {
    g += `<line x1="${P.l}" y1="${y(t)}" x2="${W - P.r}" y2="${y(t)}" stroke="#243247" stroke-width="1"/>` +
      `<text x="${P.l - 6}" y="${y(t) + 4}" fill="#6b7d94" font-size="11" text-anchor="end">${fmtTick(t)}</text>`;
  }
  g += `<polygon points="${area}" fill="${color}" opacity="0.12"/>` +
    `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    // Keep the first/last value labels inside the plot: anchor them inward
    // instead of centred, so they never collide with the y-axis tick labels.
    const anchor = i === 0 ? "start" : i === values.length - 1 ? "end" : "middle";
    const lx = i === 0 ? x(i) + 6 : i === values.length - 1 ? x(i) - 6 : x(i);
    g += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#0c1117" stroke="${color}" stroke-width="2"/>` +
      `<text x="${lx}" y="${y(v) - 10}" fill="#e8eef6" font-size="11" text-anchor="${anchor}">${fmtTick(v)}${unit}</text>` +
      `<text x="${x(i)}" y="${H - 6}" fill="#93a3b8" font-size="11" text-anchor="middle">${labels[i]}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">${g}</svg>`;
}

// Vertical bar chart.
export function barChart(labels, values, { colors = null, height = 180, unit = "" } = {}) {
  const W = 560, H = height, P = { l: 46, r: 8, t: 18, b: 26 };
  const lo = Math.min(0, ...values), hi = Math.max(...values);
  const y = v => P.t + (1 - (v - lo) / (hi - lo || 1)) * (H - P.t - P.b);
  const bw = (W - P.l - P.r) / labels.length;
  const ticks = niceTicks(lo, hi, 4).filter(t => t >= lo - 1e-9 && t <= hi + 1e-9);
  let g = "";
  for (const t of ticks) {
    g += `<line x1="${P.l}" y1="${y(t)}" x2="${W - P.r}" y2="${y(t)}" stroke="#243247" stroke-width="1"/>` +
      `<text x="${P.l - 6}" y="${y(t) + 4}" fill="#6b7d94" font-size="11" text-anchor="end">${fmtTick(t)}</text>`;
  }
  g += `<line x1="${P.l}" y1="${y(0)}" x2="${W - P.r}" y2="${y(0)}" stroke="#3a4a63" stroke-width="1"/>`;
  values.forEach((v, i) => {
    const c = colors ? colors[i % colors.length] : (v < 0 ? "#ff6b6b" : "#4cc2ff");
    const bx = P.l + i * bw + bw * 0.18, bwid = bw * 0.64;
    const top = Math.min(y(v), y(0)), h = Math.abs(y(v) - y(0));
    g += `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bwid.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${c}"/>` +
      `<text x="${(bx + bwid / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" fill="#e8eef6" font-size="11" text-anchor="middle">${fmtTick(v)}${unit}</text>` +
      `<text x="${(bx + bwid / 2).toFixed(1)}" y="${H - 6}" fill="#93a3b8" font-size="11" text-anchor="middle">${labels[i]}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">${g}</svg>`;
}

// Horizontal bars for ranked lists (e.g. prefectures, causes of death).
export function hbarChart(rows, { valueFmt = v => String(v), max = null, height = null } = {}) {
  const W = 560, rowH = 30, H = height ?? rows.length * rowH + 8;
  const hi = max ?? Math.max(...rows.map(r => r.value));
  let g = "";
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max((r.value / hi) * (W - 150), 2);
    g += `<text x="0" y="${y + 15}" fill="#e8eef6" font-size="12">${esc(r.label)}</text>` +
      `<rect x="150" y="${y + 4}" width="${w.toFixed(1)}" height="16" rx="3" fill="${r.color || PALETTE[i % PALETTE.length]}"/>` +
      `<text x="${(150 + w + 8).toFixed(1)}" y="${y + 17}" fill="#93a3b8" font-size="12">${valueFmt(r.value)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ranked bar chart">${g}</svg>`;
}

// Donut chart with a centre label.
export function donutChart(parts, { size = 190, centre = "" } = {}) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  const R = 62, C = 2 * Math.PI * R, cx = size / 2, cy = size / 2;
  let off = 0, g = "";
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const len = frac * C;
    g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.color || PALETTE[i % PALETTE.length]}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    off += len;
  });
  g += `<text x="${cx}" y="${cy - 2}" fill="#e8eef6" font-size="20" font-weight="700" text-anchor="middle">${esc(centre)}</text>` +
    `<text x="${cx}" y="${cy + 18}" fill="#93a3b8" font-size="11" text-anchor="middle">of population</text>`;
  return `<svg class="chart" viewBox="0 0 ${size} ${size}" style="max-width:${size}px;margin:0 auto" role="img" aria-label="Donut chart">${g}</svg>`;
}
