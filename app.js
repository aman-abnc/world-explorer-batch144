// API URL
const COUNTRIES_API =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

// DOM elements
const search = document.getElementById("search");
const region = document.getElementById("region");
const status = document.getElementById("status");
const grid = document.getElementById("grid");
const detail = document.getElementById("detail");
const controls = document.getElementById("controls");

// All countries
let countries = [];

// Find country
const getCountry = function (code) {
  return countries.find(function (item) {
    return item.cca3 === code;
  });
};

// Country name
const getName = function (c) {
  if (typeof c.name === "string") {
    return c.name;
  }
  if (c.name && c.name.common) {
    return c.name.common;
  }
  return "Unknown";
};

// Flag URL
const getFlag = function (c) {
  if (c.cca2) {
    return "https://flagcdn.com/w320/" + c.cca2.toLowerCase() + ".png";
  }
  return "";
};

// Capital city
const getCapital = function (c) {
  if (c.capital && c.capital.length > 0) {
    return c.capital[0];
  }
  return "N/A";
};

// Region name
const getRegion = function (c) {
  return c.region || "Unknown";
};

// Subregion name
const getSubregion = function (c) {
  return c.subregion || "N/A";
};

// Area value
const getArea = function (c) {
  if (typeof c.area === "number") {
    return c.area.toLocaleString() + " km²";
  }
  return "N/A";
};

// Filter countries
const getFiltered = function () {
  const q = search.value.trim().toLowerCase();
  const r = region.value.trim().toLowerCase();

  return countries.filter(function (c) {
    const nameMatch = getName(c).toLowerCase().includes(q);
    const regionMatch =
      !r || r === "all" || r.includes("all") || getRegion(c).toLowerCase() === r;
    return nameMatch && regionMatch;
  });
};

// Detail view
const openDetail = function (code) {
  const c = getCountry(code);
  if (!c) return;

  grid.style.display = "none";
  controls.style.display = "none";
  status.textContent = "";
  detail.style.display = "block";
  detail.innerHTML = "";

  // Back button
  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "back-btn";
  backBtn.textContent = "← Back";
  backBtn.addEventListener("click", function () {
    detail.innerHTML = "";
    detail.style.display = "none";
    grid.style.display = "grid";
    controls.style.display = "";
  });

  // Detail fields
  const img = document.createElement("img");
  img.src = getFlag(c);
  img.alt = getName(c);

  const name = document.createElement("h2");
  name.textContent = getName(c);

  const capital = document.createElement("p");
  capital.textContent = "Capital: " + getCapital(c);

  const regionText = document.createElement("p");
  regionText.textContent = "Region: " + getRegion(c);

  const subregionText = document.createElement("p");
  subregionText.textContent = "Subregion: " + getSubregion(c);

  const areaText = document.createElement("p");
  areaText.textContent = "Area: " + getArea(c);

  detail.appendChild(backBtn);
  detail.appendChild(img);
  detail.appendChild(name);
  detail.appendChild(capital);
  detail.appendChild(regionText);
  detail.appendChild(subregionText);
  detail.appendChild(areaText);
};

// Render cards
const renderCards = function (list) {
  grid.innerHTML = "";

  if (list.length === 0) {
    status.textContent = "No countries found.";
    return;
  }

  status.textContent = "";

  list.forEach(function (c) {
    // Card box
    const card = document.createElement("div");
    card.className = "card";

    // Card content
    const img = document.createElement("img");
    img.src = getFlag(c);
    img.alt = getName(c);

    const title = document.createElement("h3");
    title.textContent = getName(c);

    const capital = document.createElement("p");
    capital.textContent = "Capital: " + getCapital(c);

    const regionText = document.createElement("p");
    regionText.textContent = "Region: " + getRegion(c);

    // Detail button
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "details-btn";
    btn.textContent = "Details";
    btn.addEventListener("click", function () {
      openDetail(c.cca3);
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(capital);
    card.appendChild(regionText);
    card.appendChild(btn);

    grid.appendChild(card);
  });
};

// Fetch data
const loadCountries = function () {
  status.textContent = "Loading countries...";

  fetch(COUNTRIES_API)
    .then(function (res) {
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      return res.json();
    })
    .then(function (data) {
      countries = data;
      status.textContent = "";
      renderCards(getFiltered());
    })
    .catch(function (err) {
      console.error(err);
      status.textContent = "Failed to load countries.";
    });
};

// Search event
search.addEventListener("input", function () {
  if (search.value.trim() !== "") {
    region.selectedIndex = 0;
  }
  renderCards(getFiltered());
});

// Region event
region.addEventListener("change", function () {
  renderCards(getFiltered());
});

// Initial load
loadCountries();