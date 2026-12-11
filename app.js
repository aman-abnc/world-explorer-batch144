const COUNTRIES_API = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

const search = document.getElementById("search");

const region = document.getElementById("region");

const status = document.getElementById("status");

const grid = document.getElementById("grid");

const detail = document.getElementById("detail");

const controls = document.getElementById("controls");

let countries = [];
// console.log(countries);

const getCountry = function (code) {
  return countries.find(function (item) {
    return item.cca3 === code;
  });
};

const getName = function (c){
  return c.name || "Unknown"
};


const getFlag = function (c) {
  return "https://flagcdn.com/w320/" + c.cca2.toLowerCase() + ".png";
};


const getCapital = function (c) {
  if (c.capital && c.capital.length > 0){
    return c.capital[0];
  }
  return "N/A";
};


const getRegion = function (c) {
  return c.region || "Unknown";
};


const getPopulation = function (c) {
  if (typeof c.Population === "number"){
    return c.Population.toLocalString();
  }
  return "N/A";
};


const getFiltered = function () {
  const q = search.value.trim().toLowerCase();
  const r = region.value;

  return countries.filter(function (c) {
    const nameMatch = getName(c).toLowerCase().includes(q);
    const regionMatch = !r || getRegion(c) === r;
    return nameMatch && regionMatch;
  });
};



const renderCards = function (list) {
  grid.innerHTML = "";

  if (list.length === 0) {
    status.textContent = "No countries found.";
    return;
  }

  status.textContent = "";

  list.forEach(function (c) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = getFlag(c);
    img.alt = getName(c);

    const title = document.createElement("h3");
    title.textContent = getName(c);

    const capital = document.createElement("p");
    capital.textContent = "Capital: " + getCapital(c);

    const regionText = document.createElement("p");
    regionText.textContent = "Region: " + getRegion(c);

    const pop = document.createElement("p");
    pop.textContent = "Population: " + getPopulation(c);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Details";
    btn.addEventListener("click", function () {
      openDetail(c.cca3);
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(capital);
    card.appendChild(regionText);
    card.appendChild(pop);
    card.appendChild(btn);

    grid.appendChild(card);
  });
};