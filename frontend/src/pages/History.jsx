import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const History = () => {
  const { user, loading } = useContext(AuthContext);
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      if (user) {
        try {
          const token = localStorage.getItem('token');
          const res = await axios.get('http://localhost:4000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setHistory(res.data.watchHistory || []);
        } catch (err) {
          console.error(err);
        } finally {
          setLoadingHistory(false);
        }
      } else {
        setLoadingHistory(false);
      }
    };
    fetchHistory();
  }, [user]);

  if (loading) return <div className="loader"></div>;
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Watch History</h2>
      {loadingHistory ? (
        <div className="loader"></div>
      ) : history.length > 0 ? (
        <div className="movie-grid">
          {history.map((movie, index) => (
            <MovieCard 
              key={`${movie.movieId}-${index}`} 
              movie={movie} 
              isHistory={true} 
            />
          ))}
        </div>
      ) : (
        <p className="text-muted text-center mt-12">Your watch history is empty.</p>
      )}
    </div>
  );
};

export default History;
