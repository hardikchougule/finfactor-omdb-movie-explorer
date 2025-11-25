import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import { addFavorite, removeFavorite, isFavorite } from "../services/favorites";
import Spinner from "../components/Spinner";
function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    async function fetchMovie() {
      try {
        const response = await getMovieDetails(id);
        setMovie(response.data.data); // backend returns: { data: {} }
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setFav(isFavorite(id)); // check if movie is already favorite
        setLoading(false);
      }
    }
    fetchMovie();
  }, [id]);

  if (loading) return <Spinner />;

  if (!movie) {
    return (
      <div className="text-center text-red-500 mt-20 text-xl">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 text-white">

      <div className="flex flex-col md:flex-row gap-10">

       
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.png"}
          alt={movie.Title}
          className="w-full md:w-1/3 rounded-lg shadow-lg"
        />

       
        <div className="flex-1">

          <h1 className="text-4xl font-bold mb-4">{movie.Title}</h1>

         
          <button
            onClick={() => {
              if (fav) {
                removeFavorite(id);
                setFav(false);
              } else {
                addFavorite({ ...movie, imdbID: id });
                setFav(true);
              }
            }}
            className={`px-4 py-2 rounded-md mb-4 text-white ${
              fav ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
            } transition`}
          >
            {fav ? "Remove from Favorites" : "Add to Favorites"}
          </button>

          <p className="text-lg opacity-80 mb-2">
            <strong>Year:</strong> {movie.Year}
          </p>

          <p className="text-lg opacity-80 mb-2">
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p className="text-lg opacity-80 mb-2">
            <strong>Director:</strong> {movie.Director}
          </p>

          <p className="text-lg opacity-80 mb-2">
            <strong>Actors:</strong> {movie.Actors}
          </p>

          <p className="text-lg opacity-80 mb-6">
            <strong>IMDB Rating:</strong> {movie.imdbRating}
          </p>

          <h2 className="text-2xl font-semibold mt-4">Plot</h2>
          <p className="opacity-80 leading-relaxed">{movie.Plot}</p>
        </div>

      </div>
    </div>
  );
}

export default MovieDetails;
