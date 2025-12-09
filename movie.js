document.getElementById("searchInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") searchMovie();
});

function searchMovie() {
    let movieName = document.getElementById("searchInput").value.trim();
    let message = document.getElementById("message");
    let card = document.getElementById("movieCard");
    let similarContainer = document.getElementById("similarMovies");
    let similarTitle = document.getElementById("similarTitle");

    if (movieName === "") {
        message.textContent = "Please enter a movie name.";
        return;
    }

    message.textContent = "Loading...";
    card.classList.add("hide");
    similarContainer.classList.add("hide");
    similarTitle.classList.add("hide");

    let apiKey = "fd9d408d";
    let url = "https://www.omdbapi.com/?apikey=" + apiKey + "&t=" + encodeURIComponent(movieName);

    let httpRequest = new XMLHttpRequest();
    httpRequest.open("GET", url, true);
    httpRequest.responseType = "json";
    httpRequest.send();

    httpRequest.onload = function () {
        let movie = httpRequest.response;

        if (!movie || movie.Response === "False") {
            message.textContent = "Movie not found.";
            return;
        }

        message.textContent = "";

        // Show main card
        card.classList.remove("hide");

        // Fill movie data
        document.getElementById("poster").src = movie.Poster !== "N/A" ? movie.Poster : "placeholder.png";
        document.getElementById("title").textContent = movie.Title;
        document.getElementById("plot").textContent = movie.Plot;
        document.getElementById("year").textContent = movie.Year;
        document.getElementById("rating").textContent = movie.imdbRating;
        document.getElementById("genre").textContent = movie.Genre;
        document.getElementById("runtime").textContent = movie.Runtime;
        document.getElementById("actors").textContent = movie.Actors;
        document.getElementById("director").textContent = movie.Director;
        document.getElementById("language").textContent = movie.Language;

        // Load similar movies
        loadSimilarMovies(movie.Title);
    };

    httpRequest.onerror = function () {
        message.textContent = "Network error. Please try again.";
    };
}



function loadSimilarMovies(title) {
    let apiKey = "fd9d408d";
    let searchURL = "https://www.omdbapi.com/?apikey=" + apiKey + "&s=" + encodeURIComponent(title.split(" ")[0]);

    let container = document.getElementById("similarMovies");
    let heading = document.getElementById("similarTitle");
    container.innerHTML = "";

    let req = new XMLHttpRequest();
    req.open("GET", searchURL, true);
    req.responseType = "json";
    req.send();

    req.onload = function () {
        let data = req.response;

        if (!data.Search) return;

        heading.classList.remove("hide");
        container.classList.remove("hide");

        data.Search.slice(0, 10).forEach(movie => {
            let card = document.createElement("div");
            card.className = "similar-card";
            card.onclick = () => {
                document.getElementById("searchInput").value = movie.Title;
                searchMovie();
            };

            card.innerHTML = `
                <img class="similar-poster" src="${movie.Poster !== "N/A" ? movie.Poster : "placeholder.png"}">
                <p class="similar-title">${movie.Title}</p>
            `;

            container.appendChild(card);
        });
    };
}
