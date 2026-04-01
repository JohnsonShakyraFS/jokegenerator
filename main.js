'use strict';
(() => {
    const url = `https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=twopart`;

    // Element references for the ID, joke, answer, and button
    const loadJoke = document.querySelector("#new-joke");
    const idDisplay = document.querySelector(".ID-display");
    const jokeElement = document.querySelector("#joke")
    const answerElement = document.querySelector("#answer")

    // Function in order to fetch a joke from the API
    const fetchAJoke = () => {
        // Updates the UI to show the loading state when button is clicked
        idDisplay.textContent = 'Loading . . .';
        jokeElement.textContent = 'New Joke Loading . . .';
        answerElement.textContent = 'Please wait . . .';

        // Fetching from the API
        fetch(url)
            .then(response => response.json())
            .then(json => handleAPI(json))
            .catch(error => handleError(error))
    };

    const handleAPI = (api) => {
        console.log("API IN HANDLER: ", api);
        const joke = api.setup;
        const answer = api.delivery;
        const id = api.id;
        const overallJoke = {
            joke,
            answer,
            id
        }
        modifyElements(overallJoke);
    }

    const modifyElements = (data) => {
        jokeElement.textContent = data.joke;
        answerElement.textContent = data.answer;
        idDisplay.textContent = data.id;
    }

    const handleError = (error) => {
        console.error("API has run into an error!", error);
        document.querySelector("#joke").textContent = "Oh no! Something went wrong.";
        document.querySelector("#answer").textContent = "Please try again later.";
    }

    loadJoke.addEventListener("click", fetchAJoke);
    fetchAJoke();

})()

