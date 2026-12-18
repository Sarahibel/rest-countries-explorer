**\*** Project description and challenges **\***

For my project, I used HTML, CSS and JavaScript to build a website where you can look up countries. I used the REST Countries API to get the flags and information about each country.

You can search by name or filter by region. For example, if you click on Belgium, you can see its capital, population, languages and currency. You can also click on France to see its information since it shares a border with Belgium.

One challenge I faced was getting the country names to show up. At first I used country.name because that’s how it was written in the data.json file. When I checked the data I was getting from the API, I found out I had to use country.names.common instead.

Another challenge I faced was how to display the details of the country the user clicked on. I used the alpha-3 code to identify each country and pass it through the URL. While checking the API data, I noticed that some countries didn't have an alpha-3 code, so I used the UUID as a backup to make sure those countries could also display their details.
country.codes.alpha_3 || country.uuid

I also had trouble with the flags overlapping. I fixed that in CSS by setting the width of each flag to 100% so it would fit inside its card.

Another thing I had to figure out was how to use my API key without putting it on GitHub. I stored the key in Netlify and used a Netlify Function to get the data. I also added caching so Netlify can reuse the data for up to 24 hours.

You can try my website here

https://rest-countries-explorer-d8e3.netlify.app/

\***\* What I learned from this project \*\***

Working on this project helped me understand how HTML, CSS and JavaScript work together to build an interactive website. I learned how to fetch data from an API, understand the structure of the response and display the information dynamically using DOM manipulation.

I also became more comfortable working with arrays and JavaScript methods like forEach(), find(), map() and join(). I learned how to pass information between pages using URL parameters and how to save user preferences using localStorage.

One of the most valuable things I learned was how to protect an API key using environment variables and Netlify Functions. I also learned about pagination and caching and why it is important to avoid unnecessary API requests.

This project taught me that debugging is a big part of coding. Sometimes a small detail, like an incorrect property name or missing data, can affect the whole application. I learned to check the console, inspect the API response and break problems into smaller steps.

My biggest takeaway is that I don't have to know everything before starting a project. I can learn new concepts along the way, research what I don't understand and apply what I learn to solve problems.
