import { useEffect, useState } from "react";
import { getFavorites } from "../services/favorites";
import MovieGrid from "../components/MovieGrid";

function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setMovies(getFavorites());
    }, 0);
  }, []);

  return (
    <div className="min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Favorites</h1>
      <MovieGrid movies={movies} />
    </div>
  );
}

export default Favorites;
