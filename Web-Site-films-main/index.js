// let API_KEY = 'b971c2f0de8767f08d2bb84160ba24b7'

let API_KEY = "dcea1fd7b3e65d34387ad6de7ef9cc5e";

let urlTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;
let urlPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
let urlUpComing = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;

let append = document.querySelector(".append");
let btns = document.querySelectorAll(".btns");
let title = document.querySelector(".title");
let btn = document.querySelector(".btn");

let movieType = window.localStorage.getItem("movieType");
let pageNumber = window.localStorage.getItem("pageNumber") ? window.localStorage.getItem("pageNumber") : window.localStorage.setItem("pageNumber", 1);

title.textContent = pageNumber;

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        window.localStorage.setItem("movieType", btn.value);
        window.localStorage.setItem("pageNumber", 1);
        title.textContent = 1;
        movieType = window.localStorage.getItem("movieType");
        pageNumber = window.localStorage.getItem("pageNumber");
        renderMovies(movieType, pageNumber);
    });
});

async function renderMovies(movieType, pageNumber, search, min, max, score) {
    let url = movieType == "popular" ? urlPopular : movieType == "upcoming" ? urlUpComing : urlTop;
    url += pageNumber ? `&page=${pageNumber}` : "";
    let movies = await axios.get(url);
    movies = movies.data;

    append.innerHTML = null;

    // Search engine
    movies = search
        ? movies.results.filter((movie) => movie.original_title.toLowerCase().includes(search.toLowerCase()))
        : movies.results;
    movies = min ? movies.filter((movie) => movie.release_date.split("-")[0] >= min) : movies;
    movies = max ? movies.filter((movie) => movie.release_date.split("-")[0] <= max) : movies;
    movies = score ? movies.filter((movie) => movie.vote_average >= score) : movies;

    // Movie
    let lists = ``;
    for (const movie of movies) {
        lists += `
            <div class="movie">
                    <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}" alt="Fast &amp; Furious Presents: Hobbs &amp; Shaw">
                   <div class="movie-info">
                       <h3>${movie.original_title}</h3>
                       <span class="orange">${movie.vote_average.toFixed(1)}</span>
                    </div>
                    <span class="date">${movie.release_date}</span>
                </div>`;
    }
    append.innerHTML = lists;
}

function nextBtn() {
    pageNumber = Number(title.textContent) + 1;
    title.textContent = pageNumber;
    window.localStorage.setItem("pageNumber", pageNumber);
    renderMovies(movieType, pageNumber);
}

function prevBtn() {
    if (title.textContent == 1) {
        return;
    }
    pageNumber = Number(title.textContent) - 1;
    title.textContent = pageNumber;

    window.localStorage.setItem("pageNumber", pageNumber);
    renderMovies(movieType, pageNumber);
}

btn.addEventListener("click", () => {
    let searchEngine = search.value;
    let minYear = min.value;
    let maxYear = max.value;
    let scoreRating = score.value;
    renderMovies(movieType, pageNumber, searchEngine, minYear, maxYear, scoreRating);
});

renderMovies(movieType, pageNumber);
