const API_KEY = "82ef07bd";
const BASE_URL = "https://www.omdbapi.com/";

// Search movies by title (returns array of results)
export async function searchMovies(query) {
  const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
  const data = await response.json();
  return data.Search || [];
}

// Get full details for one movie by IMDb ID
export async function getMovieById(imdbID) {
  const response = await fetch(`${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`);
  const data = await response.json();
  return data;
}

// Get James Bond movies for default display
export async function getDefaultMovies() {
  const response = await fetch(`${BASE_URL}?s=james+bond&apikey=${API_KEY}`);
  const data = await response.json();
  return data.Search || [];
}