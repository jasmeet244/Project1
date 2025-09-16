const API_KEY = "16790b7da63f472c13f3002f2a7c6b60";
const BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/";

function buildUrl(path, params = {}) {
  const url = new URL(`${BASE}${path}`);
  url.searchParams.set("api_key", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  return url.toString();
}

export async function fetchTrending(media = "movie", time_window = "week") {
  const res = await fetch(buildUrl(`/trending/${media}/${time_window}`));
  return res.json();
}

export async function fetchMoviesByCategory(category = "popular", page = 1) {
  const res = await fetch(buildUrl(`/movie/${category}`, { page }));
  return res.json();
}

export async function fetchMovieDetails(id) {
  const res = await fetch(
    buildUrl(`/movie/${id}`, { append_to_response: "videos,credits" })
  );
  return res.json();
}

export async function searchMovies(query, page = 1) {
  const res = await fetch(
    buildUrl("/search/movie", { query, page, include_adult: false })
  );
  return res.json();
}

export function getImagePath(filePath, size = "w500") {
  if (!filePath) return null;
  return `${IMAGE_BASE}${size}${filePath}`;
}
