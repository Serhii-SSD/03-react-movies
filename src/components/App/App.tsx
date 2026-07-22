import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';

import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader"; 
import ErrorMessage from "../ErrorMessage/ErrorMessage"; 
import { fetchMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearchSubmit = (newQuery: string) => {
    setQuery(newQuery);
    setMovies([]); 
    setIsError(false);
  };

  useEffect(() => {
    if (!query) return;

    const getMovies = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        const results = await fetchMovies(query);
        
        if (results.length === 0) {
          toast.error("No movies found for your request.");
          return;
        }

        setMovies(results);
      } catch (error) {
        setIsError(true);
        console.error(error); 
        toast.error("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    getMovies();
  }, [query]);

  return (
    <div>
      {}
      <Toaster position="top-right" reverseOrder={false} />
      
      {}
      <SearchBar onSubmit={handleSearchSubmit} />

      {}
      {isError && <ErrorMessage />}

      {!isError && isLoading && <Loader />}

      {!isError && !isLoading && movies.length > 0 && (
        <MovieGrid 
          movies={movies} 
          onSelect={(movie) => setSelectedMovie(movie)} 
        />
      )}

      {}
      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
}
