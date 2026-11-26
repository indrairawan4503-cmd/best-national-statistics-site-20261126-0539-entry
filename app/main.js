// main.js — router, year selector, and the Regions page's interactive state.
import { YEARS } from "./data.js";
import { dashboard, populationView, economyView, healthView, educationView, regionsView } from "./views.js";

const app = document.getElementById("app");
const yearSelect = document.getElementById("yearSelect");

const state = {
  year: 2024,
  route: "",
  // Regions page state
  query: "",
  region: "",
  sortKey: "pop",
  sortDir: "desc",
  selected: null,
};

for (const y of YEARS) {
  const opt = document.createElement("option");
  opt.value = String(y);
  opt.textContent = String(y);
  if (y === state.year) opt.selected = true;
  yearSelect.appendChild(opt);
}

function render() {
  const y = state.year;
  let html;
  switch (state.route) {
    case "population": html = populationView(y); break;
    case "economy": html = economyView(y); break;
    case "health": html = healthView(y); break;
    case "education": html = educationView(y); break;
    case "regions": html = regionsView(state); break;
    default: html = dashboard(y);
  }
  app.innerHTML = html;
  document.querySelectorAll(".tabs a").forEach(a => {
    a.classList.toggle("active", a.dataset.route === state.route);
  });
  if (state.route === "regions") wireRegions();
  window.scrollTo(0, 0);
}

function wireRegions() {
  const search = document.getElementById("prefSearch");
  if (search) {
    search.addEventListener("input", () => { state.query = search.value; render(); restoreFocus(); });
    // Keep the caret where the user left it after a re-render.
    function restoreFocus() {
      const again = document.getElementById("prefSearch");
      if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
    }
  }
  document.querySelectorAll(".seg button").forEach(b => {
    b.addEventListener("click", () => { state.region = b.dataset.region; render(); });
  });
  document.querySelectorAll("th.sortable").forEach(th => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      else { state.sortKey = key; state.sortDir = key === "name" || key === "capital" || key === "region" ? "asc" : "desc"; }
      render();
    });
  });
  document.querySelectorAll("tr[data-pref]").forEach(tr => {
    tr.addEventListener("click", () => {
      state.selected = state.selected === tr.dataset.pref ? null : tr.dataset.pref;
      render();
    });
  });
}

function routeFromHash() {
  const h = location.hash.replace(/^#\/?/, "").split("/")[0];
  return ["", "population", "economy", "health", "education", "regions"].includes(h) ? h : "";
}

window.addEventListener("hashchange", () => { state.route = routeFromHash(); render(); });
yearSelect.addEventListener("change", () => { state.year = Number(yearSelect.value); render(); });

state.route = routeFromHash();
render();
