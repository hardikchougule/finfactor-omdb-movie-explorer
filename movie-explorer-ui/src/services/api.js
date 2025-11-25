import axios from "axios";

const API_BASE = "http://localhost:8080/api";

export const searchMovies = (query, page = 1) =>
  axios.get(`${API_BASE}/search`, {
    params: { q: query, page }
  });

export const getMovieDetails = (id) =>
  axios.get(`${API_BASE}/movie/${id}`);
