const API_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

const searchEl = document.getElementById("search");
const regionEl = document.getElementById("region");
const statusEl = document.getElementById("status");
const gridEl = document.getElementById("grid");
const detailEl = document.getElementById("detail");
const controlsEl = document.getElementById("controls");

let countries = [];

function setStatus(msg) {
  statusEl.textContent = msg || "";
}

async function loadCountries() {
  setStatus("Loading...");
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Error ${res.status}`);
    countries = await res.json();
    setStatus("");
  } catch (err) {
    console.error(err);
    setStatus("Failed to load countries.");
  }
}

loadCountries();