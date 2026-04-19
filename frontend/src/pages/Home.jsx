import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { Search } from 'lucide-react';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch initial movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:4000/api/movies/all');
        setMovies(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    
    setLoading(true);
    setError('');
    
    try {
      const res = await axios.get(`http://localhost:4000/api/movies/recommend?movie=${encodeURIComponent(query)}`);
      setMovies(res.data.recommendations);
      if (res.data.recommendations.length === 0) {
        setError('No recommendations found for this movie.');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Error fetching recommendations');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="hero-section">
        <h1 className="text-4xl font-bold mb-4">Discover Your Next Favorite Movie</h1>
        <p className="text-muted max-w-2xl mx-auto mb-6">
          Enter a movie you recently watched or loved, and our AI-powered engine will recommend content perfectly tailored to your taste.
        </p>
        
        <form onSubmit={handleSearch} className="search-bar">
          <input 
            type="text" 
            placeholder="E.g., Inception, The Dark Knight..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn flex items-center gap-2">
            <Search size={20} /> Search
          </button>
        </form>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-12">
        {loading ? (
          <div className="loader"></div>
        ) : error ? (
          <div className="error-msg text-center">{error}</div>
        ) : movies.length > 0 ? (
          <>
            <h2 className="text-2xl font-bold mb-6">
              {query ? `Recommendations for "${query}"` : 'Trending Movies'}
            </h2>
            <div className="movie-grid">
              {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        ) : (
          <p className="text-center text-muted mt-8">No movies to display.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
