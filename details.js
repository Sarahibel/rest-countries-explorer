// Get the country code from the URL
const params = new URLSearchParams(window.location.search);
const countryCode = params.get("code");

// Fetch the countries
async function fetchCountryDetails() {
  try {
    const response = await fetch("/.netlify/functions/countries");

    if (!response.ok) {
      throw new Error("Could not load country details.");
    }

    const countries = await response.json();

    // Find the country selected by the user
    const country = countries.find(function (item) {
      return item.codes.alpha_3 === countryCode || item.uuid === countryCode;
    });

    // Get the details section
    const container = document.getElementById("country-details");

    // Check if the country exists
    if (!countryCode || !country) {
      container.textContent = "Country not found.";
      return;
    }

    // Create the flag
    const flag = document.createElement("img");
    flag.src = country.flag.url_png;
    flag.alt = "Flag of " + country.names.common;

    // Create the country name
    const heading = document.createElement("h2");
    heading.textContent = country.names.common;

    // Display the elements
    container.appendChild(flag);
    container.appendChild(heading);
    // Create population
    const population = document.createElement("p");
    population.textContent =
      "Population: " + country.population.toLocaleString();

    // Create region
    const region = document.createElement("p");
    region.textContent = "Region: " + country.region;

    // Create subregion
    const subregion = document.createElement("p");
    subregion.textContent = "Subregion: " + country.subregion;

    // Create capital
    const capital = document.createElement("p");
    capital.textContent = "Capital: " + (country.capitals[0]?.name || "N/A");

    // Display country information
    container.appendChild(population);
    container.appendChild(region);
    container.appendChild(subregion);
    container.appendChild(capital);
    // Get the country languages
    const languages = document.createElement("p");

    const languageNames = country.languages.map(function (language) {
      return language.name;
    });

    languages.textContent = "Languages: " + (languageNames.join(", ") || "N/A");

    // Get the country currencies
    const currencies = document.createElement("p");

    const currencyNames = country.currencies.map(function (currency) {
      return currency.name;
    });

    currencies.textContent =
      "Currencies: " + (currencyNames.join(", ") || "N/A");

    // Display languages and currencies
    container.appendChild(languages);
    container.appendChild(currencies);
    // Create the border countries section
    const borders = document.createElement("div");
    borders.classList.add("borders");
    borders.textContent = "Border Countries: ";

    // Check if the country has borders
    if (country.borders && country.borders.length > 0) {
      country.borders.forEach(function (code) {
        // Find the neighboring country
        const neighbor = countries.find(function (item) {
          return item.codes.alpha_3 === code;
        });

        // Create a clickable link
        if (neighbor) {
          const link = document.createElement("a");
          link.href = "details.html?code=" + code;
          link.textContent = neighbor.names.common;

          borders.appendChild(link);
        }
      });
    } else {
      borders.textContent = "Border Countries: None";
    }

    container.appendChild(borders);
  } catch (error) {
    console.error("Error:", error);
  }
}

fetchCountryDetails();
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
