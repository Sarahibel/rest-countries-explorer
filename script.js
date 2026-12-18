// Fetch the sample country data included with the starter files.
async function fetchCountries() {
  try {
    const response = await fetch("/.netlify/functions/countries");

    if (!response.ok) {
      throw new Error("Could not load the country data.");
    }
    const countries = await response.json();
    const container = document.getElementById("countries");

    countries.forEach(function (country) {
      const card = document.createElement("a");
      card.href =
        "details.html?code=" + (country.codes.alpha_3 || country.uuid);
      //dataset it allows us to store additional information inside an HTML element
      card.classList.add("country-card");
      card.dataset.region = country.region;
      const flag = document.createElement("img");
      flag.src = country.flag.url_png;
      flag.alt = "Flag of " + country.names.common;

      const heading = document.createElement("h2");
      heading.textContent = country.names.common;
      const population = document.createElement("p");
      population.textContent =
        "Population: " + country.population.toLocaleString();

      const region = document.createElement("p");
      region.textContent = "Region: " + country.region;

      const capital = document.createElement("p");
      capital.textContent = "Capital: " + (country.capitals[0]?.name || "N/A");
      card.appendChild(flag);
      card.appendChild(heading);
      card.appendChild(population);
      card.appendChild(region);
      card.appendChild(capital);
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching countries:", error);
  }
}

fetchCountries();

// // Search and region filtering
const searchInput = document.getElementById("search");
const regionFilter = document.getElementById("region");

function filterCountries() {
  const search = searchInput.value.trim().toLowerCase();
  const region = regionFilter.value;

  document.querySelectorAll(".country-card").forEach(function (card) {
    const name = card.querySelector("h2").textContent.toLowerCase();

    const matchesRegion = region === "All" || card.dataset.region === region;

    card.hidden = !(name.includes(search) && matchesRegion);
  });
}
searchInput.addEventListener("input", filterCountries);
regionFilter.addEventListener("change", filterCountries);

//Implement dark and light mode
// Toggle dark and light mode
const themeButton = document.getElementById("theme-toggle");

// Restore the saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeButton.textContent = "☀️ Light Mode";
}

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeButton.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
