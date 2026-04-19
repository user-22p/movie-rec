import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Heart, Play, Trash2 } from 'lucide-react';

const MovieCard = ({ movie, isFavorite = false, isHistory = false, onRemove }) => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleFavorite = async () => {
    if (!user) return alert("Please login to add favorites");
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:4000/api/movies/favorites', {
        movieId: movie.id || movie.movieId,
        title: movie.title,
        poster: movie.poster
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Added to favorites!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding to favorites');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:4000/api/movies/favorites/${movie.movieId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (onRemove) onRemove(movie.movieId);
    } catch (err) {
      console.error(err);
    }
  };

  const handleWatch = async () => {
    if (!user) return alert("Please login to record watch history");
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:4000/api/movies/history', {
        movieId: movie.id || movie.movieId,
        title: movie.title,
        poster: movie.poster
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`Playing: ${movie.title}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="movie-card">
      <img src={movie.poster || 'https://via.placeholder.com/300x450?text=No+Poster'} alt={movie.title} className="movie-poster" />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        {movie.genre && <div className="movie-genre">{movie.genre}</div>}
        {movie.overview && <p className="movie-overview">{movie.overview}</p>}
        
        <div className="card-actions">
          <button className="btn flex items-center justify-center gap-1" onClick={handleWatch}>
            <Play size={16} /> Watch
          </button>
          
          {isFavorite ? (
            <button className="btn btn-secondary flex items-center justify-center text-red-400" onClick={handleRemoveFavorite}>
              <Trash2 size={16} /> Remove
            </button>
          ) : !isHistory && (
            <button className="btn btn-secondary flex items-center justify-center" onClick={handleFavorite} disabled={loading}>
              <Heart size={16} fill={loading ? "white" : "none"} /> Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
