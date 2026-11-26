// views.js — one render function per route. All figures carry source + year.
import { YEARS, SERIES, SRC, AGE_2024, CAUSES_2023, HEALTH, EDUCATION, PREFECTURES, valueAt, fmt, totalPop } from "./data.js";
import { lineChart, barChart, hbarChart, donutChart } from "./charts.js";

function srcLine(source, year) {
  return `<p class="src"><b>Source:</b> ${source}, ${year}</p>`;
}
function kpi(label, value, note) {
  return `<div class="kpi"><div class="k-label">${label}</div><div class="k-value">${value}</div><div class="k-delta">${note}</div></div>`;
}
function panel(title, unit, body, source, year) {
  return `<section class="panel"><h3>${title}<span class="unit">${unit}</span></h3>${body}${srcLine(source, year)}</section>`;
}
function yearLabels() { return YEARS.map(String); }

export function dashboard(year) {
  const pop = valueAt("population", year), aged = valueAt("aged65", year);
  const gdp = valueAt("gdpNom", year), unemp = valueAt("unemp", year);
  const life = valueAt("lifeExp", year), cpi = valueAt("cpi", year);
  const top10 = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `
  <h1>Japan at a glance — ${year}</h1>
  <p class="lede">One dashboard for the country: 124 million people, the world's fourth-largest
  economy, the longest-lived population on earth. Pick a year above; every figure below
  follows it, and every chart shows the full 2019–${year} series.</p>
  <div class="kpis">
    ${kpi("Population", fmt(pop) + " m", `Share aged 65+: ${fmt(aged)}%`)}
    ${kpi("Nominal GDP", "$" + fmt(gdp, 2) + " tn", "4th largest economy in the world")}
    ${kpi("Unemployment", fmt(unemp) + "%", "Labour Force Survey")}
    ${kpi("Life expectancy", fmt(life) + " yrs", "Longest in the world")}
    ${kpi("Inflation (CPI)", fmt(cpi, 1) + "%", "Year on year")}
    ${kpi("Prefectures", "47", `Largest: Tokyo, ${fmt(14180 / 1000)} m people`)}
  </div>
  <div class="grid">
    ${panel("Population", "million people", lineChart(yearLabels(), SERIES.population.values, { color: "#4cc2ff" }), SRC.pop, year)}
    ${panel("Nominal GDP", "US$ trillion", barChart(yearLabels(), SERIES.gdpNom.values, {}), SRC.imf, year)}
    ${panel("Real GDP growth", "% year on year", barChart(yearLabels(), SERIES.gdpGrowth.values, { unit: "%" }), SRC.cab, year)}
    ${panel("Unemployment rate", "% of labour force", lineChart(yearLabels(), SERIES.unemp.values, { color: "#ffd166", ymin: 2, ymax: 3 }), SRC.labour, year)}
    ${panel("Life expectancy", "years", lineChart(yearLabels(), SERIES.lifeExp.values, { color: "#7ee081", ymin: 83.5, ymax: 85 }), SRC.mhlw, year)}
    ${panel("Live births", "thousands", barChart(yearLabels(), SERIES.births.values, { colors: ["#c792ea"] }), SRC.mhlw, year)}
    ${panel("Largest prefectures", "thousands of people", hbarChart(top10.map(p => ({ label: p.name, value: p.pop })), { valueFmt: v => fmt(v, 0) }), SRC.pop, year)}
    ${panel("Age structure " + year, "% of population", donutChart(AGE_2024.map((a, i) => ({ label: a.group, value: a.share, color: ["#4cc2ff", "#7ee081", "#ff6b6b"][i] })), { centre: fmt(aged) + "%" }) +
      `<div class="legend">${AGE_2024.map((a, i) => `<span><i style="background:${["#4cc2ff", "#7ee081", "#ff6b6b"][i]}"></i>${a.group}: ${fmt(a.share)}%</span>`).join("")}</div>`, SRC.pop, year)}
  </div>
  <h2>Explore deeper</h2>
  <p class="lede"><a href="#/population">Population</a> — shrinking and ageing, prefecture by prefecture.
  <a href="#/economy">Economy</a> — GDP, prices, jobs and trade.
  <a href="#/health">Health</a> — the world's longest lives.
  <a href="#/education">Education</a> — schools and universities.
  <a href="#/regions">Regions</a> — search all 47 prefectures.</p>`;
}

export function populationView(year) {
  const pop = valueAt("population", year), aged = valueAt("aged65", year);
  const births = valueAt("births", year), fert = valueAt("fertility", year);
  const top10 = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <h1>Population — ${year}</h1>
  <p class="lede">Japan's population has fallen every year since its 2008 peak. Fewer births,
  the world's oldest population, and a widening gap between growing Tokyo and shrinking rural prefectures.</p>
  <div class="kpis">
    ${kpi("Total population", fmt(pop) + " m", "Down from 126.2 m in 2019")}
    ${kpi("Aged 65+", fmt(aged) + "%", "Highest share of any country")}
    ${kpi("Live births", fmt(births, 0) + " k", "Lowest on record")}
    ${kpi("Fertility rate", fmt(fert, 2), "Replacement level is 2.07")}
  </div>
  <div class="grid">
    ${panel("Total population", "million", lineChart(yearLabels(), SERIES.population.values, { color: "#4cc2ff" }), SRC.pop, year)}
    ${panel("Share aged 65+", "% of population", lineChart(yearLabels(), SERIES.aged65.values, { color: "#ff6b6b", ymin: 27, ymax: 30 }), SRC.pop, year)}
    ${panel("Live births", "thousands", barChart(yearLabels(), SERIES.births.values, { colors: ["#c792ea"] }), SRC.mhlw, year)}
    ${panel("Total fertility rate", "children per woman", lineChart(yearLabels(), SERIES.fertility.values, { color: "#ffd166", ymin: 1.0, ymax: 1.5 }), SRC.mhlw, year)}
    ${panel("Age structure", "% of population, " + year, donutChart(AGE_2024.map((a, i) => ({ label: a.group, value: a.share, color: ["#4cc2ff", "#7ee081", "#ff6b6b"][i] })), { centre: fmt(aged) + "%" }) +
      `<div class="legend">${AGE_2024.map((a, i) => `<span><i style="background:${["#4cc2ff", "#7ee081", "#ff6b6b"][i]}"></i>${a.group}: ${fmt(a.share)}%</span>`).join("")}</div>`, SRC.pop, year)}
    ${panel("Largest prefectures", "thousands of people", hbarChart(top10.map(p => ({ label: p.name, value: p.pop })), { valueFmt: v => fmt(v, 0) }), SRC.pop, year)}
  </div>
  <h2>What the numbers say</h2>
  <p class="lede">In ${year}, about ${fmt(aged)}% of Japan was aged 65 or older — roughly one person in three.
  Births fell to ${fmt(births, 0)} thousand while deaths ran near 1.6 million, so the population shrank by
  about half a million in a single year. Only Tokyo, Kanagawa and a handful of prefectures still grow.</p>`;
}

export function economyView(year) {
  const gdp = valueAt("gdpNom", year), growth = valueAt("gdpGrowth", year);
  const cpi = valueAt("cpi", year), unemp = valueAt("unemp", year);
  const exp = valueAt("exports", year), imp = valueAt("imports", year);
  const debt = valueAt("debt", year);
  return `
  <h1>Economy — ${year}</h1>
  <p class="lede">The world's fourth-largest economy: export-led manufacturing, near-full employment,
  and the highest public debt ratio of any advanced economy — alongside inflation that finally
  returned after two decades of deflation.</p>
  <div class="kpis">
    ${kpi("Nominal GDP", "$" + fmt(gdp, 2) + " tn", "4th in the world, after US, China, Germany")}
    ${kpi("Real growth", fmt(growth, 1) + "%", "Year on year")}
    ${kpi("Inflation (CPI)", fmt(cpi, 1) + "%", "Bank of Japan target: 2%")}
    ${kpi("Unemployment", fmt(unemp) + "%", "Near full employment")}
    ${kpi("Trade balance", (exp - imp >= 0 ? "+" : "−") + "¥" + fmt(Math.abs(exp - imp), 1) + " tn", `Exports ¥${fmt(exp, 1)} tn · imports ¥${fmt(imp, 1)} tn`)}
    ${kpi("Public debt", fmt(debt, 0) + "% of GDP", "Highest among advanced economies")}
  </div>
  <div class="grid">
    ${panel("Nominal GDP", "US$ trillion", barChart(yearLabels(), SERIES.gdpNom.values, {}), SRC.imf, year)}
    ${panel("Real GDP growth", "% year on year", barChart(yearLabels(), SERIES.gdpGrowth.values, { unit: "%" }), SRC.cab, year)}
    ${panel("Consumer price inflation", "% year on year", barChart(yearLabels(), SERIES.cpi.values, { unit: "%" }), SRC.pop, year)}
    ${panel("Unemployment rate", "% of labour force", lineChart(yearLabels(), SERIES.unemp.values, { color: "#ffd166", ymin: 2, ymax: 3 }), SRC.labour, year)}
    ${panel("Trade balance", "¥ trillion (exports − imports)", barChart(yearLabels(), SERIES.exports.values.map((e, i) => +(e - SERIES.imports.values[i]).toFixed(1)), { colors: ["#7ee081"], unit: "" }) +
      `<div class="legend"><span><i style="background:#7ee081"></i>Exports ¥${fmt(exp, 1)} tn · imports ¥${fmt(imp, 1)} tn in ${year} — a deficit of ¥${fmt(imp - exp, 1)} tn</span></div>`, SRC.mof, year)}
    ${panel("Public debt", "% of GDP", lineChart(yearLabels(), SERIES.debt.values, { color: "#ff6b6b", ymin: 210, ymax: 265 }), SRC.imf, year)}
  </div>`;
}

export function healthView(year) {
  const life = valueAt("lifeExp", year);
  return `
  <h1>Health — ${year}</h1>
  <p class="lede">Japanese people live longer than anyone else on earth — ${fmt(life)} years at birth in ${year} —
  on universal health insurance, a diet low in saturated fat, and one of the densest hospital networks in the world.</p>
  <div class="kpis">
    ${kpi("Life expectancy", fmt(life) + " yrs", "World's longest")}
    ${kpi("Doctors", fmt(HEALTH.doctorsPer100k, 1) + " / 100k", HEALTH.doctorsPer100k.src + ", " + HEALTH.doctorsPer100k.year)}
    ${kpi("Hospital beds", fmt(HEALTH.bedsPer100k, 0) + " / 100k", HEALTH.bedsPer100k.src + ", " + HEALTH.bedsPer100k.year)}
    ${kpi("Hospitals", fmt(HEALTH.hospitals.value, 0), HEALTH.hospitals.src + ", " + HEALTH.hospitals.year)}
    ${kpi("Health spending", fmt(HEALTH.healthSpend.value, 1) + "% of GDP", HEALTH.healthSpend.src + ", " + HEALTH.healthSpend.year)}
  </div>
  <div class="grid">
    ${panel("Life expectancy at birth", "years", lineChart(yearLabels(), SERIES.lifeExp.values, { color: "#7ee081", ymin: 83.5, ymax: 85 }), SRC.mhlw, year)}
    ${panel("Leading causes of death", "% of all deaths, 2023", hbarChart(CAUSES_2023.map(c => ({ label: c.cause, value: c.share })), { valueFmt: v => fmt(v, 1) + "%", max: 30 }), SRC.mhlw, 2023)}
  </div>
  <h2>Why Japan lives longest</h2>
  <p class="lede">Cancer is the leading cause of death (26.5% of deaths in 2023), followed by heart disease (14.9%).
  Universal coverage since 1961, low obesity rates and regular health checks keep mortality low — but an ageing
  population means deaths now outnumber births by more than two to one.</p>`;
}

export function educationView(year) {
  const enrol = valueAt("enrolUni", year);
  const levels = [
    { level: "Primary school (6 years)", enrol: 99.9 },
    { level: "Lower secondary (3 years)", enrol: 99.9 },
    { level: "Upper secondary (3 years)", enrol: 98.8 },
    { level: "University (4 years)", enrol: enrol },
    { level: "Junior college (2 years)", enrol: 6.4 },
  ];
  return `
  <h1>Education — ${year}</h1>
  <p class="lede">Near-universal schooling through age 18, and ${fmt(enrol, 1)}% of high-school graduates
  went on to university in ${year} — the highest rate on record.</p>
  <div class="kpis">
    ${kpi("Universities", fmt(EDUCATION.universities.value, 0), EDUCATION.universities.src)}
    ${kpi("University students", fmt(EDUCATION.uniStudents.value, 2) + " m", EDUCATION.uniStudents.src)}
    ${kpi("High-school enrolment", fmt(EDUCATION.highSchoolEnrol.value, 1) + "%", EDUCATION.highSchoolEnrol.src)}
    ${kpi("University enrolment", fmt(enrol, 1) + "%", "Of high-school graduates, " + year)}
    ${kpi("Adult literacy", fmt(EDUCATION.literacy.value, 1) + "%", EDUCATION.literacy.src)}
  </div>
  <div class="grid">
    ${panel("University enrolment rate", "% of high-school graduates", lineChart(yearLabels(), SERIES.enrolUni.values, { color: "#c792ea", ymin: 50, ymax: 60 }), SRC.mext, year)}
    <section class="panel"><h3>Enrolment by school level <span class="unit">%, ${year}</span></h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Level</th><th>Enrolment rate</th></tr></thead>
        <tbody>${levels.map(l => `<tr><td>${l.level}</td><td>${fmt(l.enrol, 1)}%</td></tr>`).join("")}</tbody>
      </table></div>
      ${srcLine(SRC.mext, year)}
    </section>
  </div>
  <h2>How the system works</h2>
  <p class="lede">Compulsory education runs nine years — six of primary, three of lower secondary — and is
  free in public schools. Almost everyone continues to upper secondary, and university entry is decided by
  competitive entrance exams. Japan has ${fmt(EDUCATION.universities.value, 0)} universities, about four in
  five of them private.</p>`;
}

// Regions view: search + region filter + sortable table + detail card.
// State lives in main.js and is passed in; this file only renders.
export function regionsView(state) {
  const { query, region, sortKey, sortDir, selected } = state;
  const q = query.trim().toLowerCase();
  let rows = PREFECTURES.filter(p =>
    (!region || p.region === region) &&
    (!q || p.name.toLowerCase().includes(q) || p.ja.includes(q) || p.capital.toLowerCase().includes(q)));
  const dir = sortDir === "asc" ? 1 : -1;
  rows = [...rows].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * dir;
  });
  const regions = [...new Set(PREFECTURES.map(p => p.region))];
  const arrow = k => sortKey === k ? (sortDir === "asc" ? " ▲" : " ▼") : "";
  const sel = selected ? PREFECTURES.find(p => p.name === selected) : null;
  const total = totalPop();
  return `
  <h1>Regions — all 47 prefectures</h1>
  <p class="lede">Search any prefecture, filter by region, or sort the table by population, density or
  annual change. Click a row to see its detail. Total population across all prefectures:
  ${fmt(total / 1000, 2)} million (${2024}).</p>
  <div class="toolbar">
    <input type="search" id="prefSearch" placeholder="Search prefecture or capital…" value="${query.replace(/"/g, "&quot;")}" aria-label="Search prefectures">
    <div class="seg" role="group" aria-label="Filter by region">
      <button data-region="" class="${!region ? "on" : ""}">All regions</button>
      ${regions.map(r => `<button data-region="${r}" class="${region === r ? "on" : ""}">${r}</button>`).join("")}
    </div>
  </div>
  <div class="table-wrap"><table>
    <thead><tr>
      <th class="sortable" data-sort="name">Prefecture${arrow("name")}</th>
      <th class="sortable" data-sort="capital">Capital${arrow("capital")}</th>
      <th class="sortable" data-sort="region">Region${arrow("region")}</th>
      <th class="sortable" data-sort="pop">Population (k)${arrow("pop")}</th>
      <th class="sortable" data-sort="density">Density /km²${arrow("density")}</th>
      <th class="sortable" data-sort="change">Change / yr${arrow("change")}</th>
    </tr></thead>
    <tbody>
      ${rows.length ? rows.map(p => `<tr data-pref="${p.name}" style="cursor:pointer">
        <td>${p.name} <span style="color:var(--faint)">${p.ja}</span></td>
        <td>${p.capital}</td><td>${p.region}</td>
        <td>${fmt(p.pop, 0)}</td><td>${fmt(p.density, 0)}</td>
        <td class="${p.change >= 0 ? "num-pos" : "num-neg"}">${p.change >= 0 ? "+" : ""}${fmt(p.change, 2)}%</td>
      </tr>`).join("") : `<tr><td colspan="6">No prefecture matches “${query}”.</td></tr>`}
    </tbody>
  </table></div>
  <p class="src"><b>Source:</b> ${SRC.pop}, 2024 · density from the 2020 Census land area · ${rows.length} of 47 prefectures shown</p>
  ${sel ? `<div class="detail"><h3>${sel.name} ${sel.ja}</h3>
    <p>Capital: <b>${sel.capital}</b> · Region: <b>${sel.region}</b></p>
    <p><span class="pill">Population: ${fmt(sel.pop, 0)} thousand</span>
    <span class="pill">Density: ${fmt(sel.density, 0)} /km²</span>
    <span class="pill">Change: ${sel.change >= 0 ? "+" : ""}${fmt(sel.change, 2)}% per year</span>
    <span class="pill">Share of Japan: ${fmt(sel.pop / total * 100, 2)}%</span></p>
    <p class="src"><b>Source:</b> ${SRC.pop}, 2024</p></div>` : ""}
  <h2>Reading the map</h2>
  <p class="lede">Tokyo holds ${fmt(14180 / total * 100, 1)}% of the country in 0.6% of its land.
  The three fastest-shrinking prefectures are Akita (−1.34%), Aomori (−1.12%) and Kochi (−1.10%) —
  all rural, all ageing fastest. Only Tokyo, Kanagawa, Saitama, Chiba and Okinawa still grow.</p>`;
}
