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
      const card = document.createElement("article");
      card.classList.add("country-card");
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
