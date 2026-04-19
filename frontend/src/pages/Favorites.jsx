import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const Favorites = () => {
  const { user, loading } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loadingFavs, setLoadingFavs] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (user) {
        try {
          const token = localStorage.getItem('token');
          const res = await axios.get('http://localhost:4000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setFavorites(res.data.favorites || []);
        } catch (err) {
          console.error(err);
        } finally {
          setLoadingFavs(false);
        }
      } else {
        setLoadingFavs(false);
      }
    };
    fetchFavorites();
  }, [user]);

  const handleRemove = (movieId) => {
    setFavorites(favorites.filter(f => f.movieId !== movieId));
  };

  if (loading) return <div className="loader"></div>;
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Your Favorites</h2>
      {loadingFavs ? (
        <div className="loader"></div>
      ) : favorites.length > 0 ? (
        <div className="movie-grid">
          {favorites.map(movie => (
            <MovieCard 
              key={movie.movieId} 
              movie={movie} 
              isFavorite={true} 
              onRemove={handleRemove} 
            />
          ))}
        </div>
      ) : (
        <p className="text-muted text-center mt-12">You haven't saved any movies to your favorites yet.</p>
      )}
    </div>
  );
};

export default Favorites;
