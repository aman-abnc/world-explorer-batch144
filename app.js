const API_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

const searchEl = document.getElementById("search");
const regionEl = document.getElementById("region");
const statusEl = document.getElementById("status");
const gridEl = document.getElementById("grid");
const detailEl = document.getElementById("detail");
const controlsEl = document.getElementById("controls");

let countries = [];

const getName = (c) =>
  typeof c?.name === "string" ? c.name : c?.name?.common || "Unknown";

const getFlag = (c) => {
  if (c?.flags?.png) return c.flags.png;
  if (c?.flags?.svg) return c.flags.svg;
  const code =
    typeof c?.cca2 === "string" && c.cca2.length === 2
      ? c.cca2.toLowerCase()
      : typeof c?.flag === "string" && c.flag.length === 2
      ? c.flag.toLowerCase()
      : "";
  return code ? `https://flagcdn.com/w320/${code}.png` : "";
};

const getCapital = (c) =>
  Array.isArray(c?.capital) ? c.capital.join(", ") : c?.capital || "N/A";

const getPop = (c) => {
  const val = c?.population ?? c?.pop;
  if (val === undefined || val === null || val === "") return "Not available";
  const num = Number(val);
  return Number.isFinite(num) ? num.toLocaleString("en-US") : "Not available";
};

function setStatus(msg) {
  statusEl.textContent = msg || "";
}

function renderList() {
  gridEl.textContent = "";
  const q = searchEl.value.trim().toLowerCase();
  const reg = regionEl.value;

  const list = countries.filter((c) => {
    const okName = !q || getName(c).toLowerCase().includes(q);
    const okReg = reg === "all" || c.region === reg;
    return okName && okReg;
  });

  if (!countries.length) return;
  if (!list.length) return setStatus("No countries found.");
  setStatus("");

  list.forEach((c) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = getFlag(c);
    img.alt = getName(c);

    const body = document.createElement("div");
    body.className = "card-body";

    const h3 = document.createElement("h3");
    h3.textContent = getName(c);

    const cap = document.createElement("p");
    cap.textContent = `Capital: ${getCapital(c)}`;

    const rgn = document.createElement("p");
    rgn.textContent = `Region: ${c.region || "N/A"}`;

    const pop = document.createElement("p");
    pop.textContent = `Population: ${getPop(c)}`;

    const btn = document.createElement("button");
    btn.className = "btn";
    btn.dataset.code = c.cca3;
    btn.textContent = "Details";

    body.append(h3, cap, rgn, pop, btn);
    card.append(img, body);
    gridEl.appendChild(card);
  });
}

function showDetail(code) {
  const c = countries.find((item) => item.cca3 === code);
  if (!c) return;

  controlsEl.classList.add("hidden");
  gridEl.classList.add("hidden");
  detailEl.classList.remove("hidden");
  detailEl.textContent = "";

  const back = document.createElement("button");
  back.className = "btn";
  back.dataset.back = "true";
  back.textContent = "← Back";

  const box = document.createElement("div");
  box.className = "detail-box";

  const img = document.createElement("img");
  img.src = getFlag(c);
  img.alt = getName(c);

  const h2 = document.createElement("h2");
  h2.textContent = getName(c);

  const cap = document.createElement("p");
  cap.textContent = `Capital: ${getCapital(c)}`;

  const rgn = document.createElement("p");
  rgn.textContent = `Region: ${c.region || "N/A"}`;

  const pop = document.createElement("p");
  pop.textContent = `Population: ${getPop(c)}`;

  box.append(img, h2, cap, rgn, pop);
  detailEl.append(back, box);
}

async function loadCountries() {
  setStatus("Loading...");
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Error ${res.status}`);
    countries = await res.json();
    setStatus("");
    renderList();
  } catch (err) {
    console.error(err);
    setStatus("Failed to load countries.");
  }
}

searchEl.addEventListener("input", renderList);
regionEl.addEventListener("change", renderList);

document.addEventListener("click", (e) => {
  const detBtn = e.target.closest("[data-code]");
  if (detBtn) return showDetail(detBtn.dataset.code);

  if (e.target.closest("[data-back]")) {
    detailEl.classList.add("hidden");
    controlsEl.classList.remove("hidden");
    gridEl.classList.remove("hidden");
  }
});

loadCountries();