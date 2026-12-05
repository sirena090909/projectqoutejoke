
// Generate Random Quote
async function getQuote() {
    const result = document.getElementById("result");

    result.innerText = "Loading quote...";

    try {
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        const data = await response.json();

        result.innerText =
            '"' + data.quote + '"\n\n- ' + data.author;

    } catch (error) {
        result.innerText = "Failed to load quote. Try again!";
    }
}

// Generate Random Joke

async function getJoke() {
    const result = document.getElementById("result");

    result.innerText = "Loading joke...";

    try {
        const response = await fetch(
            "https://icanhazdadjoke.com/",
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();

        result.innerText = data.joke;

    } catch (error) {
        result.innerText = "Sorry! Could not load joke. Please try again.";
        console.error(error);
    }
}
