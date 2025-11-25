import { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import Spinner from "../components/Spinner"; 
import { searchMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true); 

    try {
      const response = await searchMovies(query);
      setMovies(response.data.results || []);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      {loading && <Spinner />}
      
      <MovieGrid movies={movies} />
    </div>
  );
}

export default Home;
