export const getFavorites = () => {
  const data = localStorage.getItem("favorites");
  return data ? JSON.parse(data) : [];
};

export const addFavorite = (movie) => {
  const existing = getFavorites();
  const updated = [...existing, movie];
  localStorage.setItem("favorites", JSON.stringify(updated));
};

export const removeFavorite = (id) => {
  const existing = getFavorites();
  const updated = existing.filter((m) => m.imdbID !== id);
  localStorage.setItem("favorites", JSON.stringify(updated));
};

export const isFavorite = (id) => {
  const existing = getFavorites();
  return existing.some((m) => m.imdbID === id);
};
