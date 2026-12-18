// Netlify runs this function when the webpage requests country data
exports.handler = async function () {
  try {
    const countries = [];
    let offset = 0;
    let more = true;

    // The API returns countries in pages, so request each page
    while (more) {
      const url = `https://api.restcountries.com/countries/v5?limit=100&offset=${offset}`;
      const response = await fetch(url, {
        headers: {
          // Netlify stores the key outside our public code.
          Authorization: `Bearer ${process.env.REST_COUNTRIES_API_KEY}`,
        },
      });

      // Stop if the API reports an error.
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      countries.push(...result.data.objects); // Add this page to the array
      more = result.data.meta.more; // Check if another page exists
      offset = offset + 100;
    }

    // Send the countries to the webpage
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
        "Netlify-CDN-Cache-Control": "public, durable, max-age=86400",
      },
      body: JSON.stringify(countries),
    };
  } catch (error) {
    console.error("API request failed:", error.message);
    // Send a helpful message if the request fails
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ message: "Could not load countries." }),
    };
  }
};
