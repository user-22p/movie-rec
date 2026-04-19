const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const axios = require('axios');

// Proxy to ML service for recommendations
router.get('/recommend', async (req, res) => {
  try {
    const { movie } = req.query;
    if (!movie) return res.status(400).json({error: "No movie provided"});
    const ML_API_URL = process.env.ML_API_URL || 'http://127.0.0.1:5000';
    const response = await axios.get(`${ML_API_URL}/recommend?movie=${encodeURIComponent(movie)}`);
    res.json(response.data);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res.status(404).json(err.response.data);
    }
    res.status(500).json({ error: 'Failed to fetch recommendations', details: err.message });
  }
});

// Proxy to get all movies from ML service (for standard listing)
router.get('/all', async (req, res) => {
  try {
    const ML_API_URL = process.env.ML_API_URL || 'http://127.0.0.1:5000';
    const response = await axios.get(`${ML_API_URL}/movies`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch movies', details: err.message });
  }
});

// Favorites
router.post('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { movieId, title, poster } = req.body;
    
    if (user.favorites.some(f => f.movieId === String(movieId))) {
      return res.status(400).json({ message: 'Movie already in favorites' });
    }
    
    user.favorites.push({ movieId: String(movieId), title, poster });
    await user.save();
    res.json(user.favorites);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.delete('/favorites/:movieId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.favorites = user.favorites.filter(f => f.movieId !== String(req.params.movieId));
    await user.save();
    res.json(user.favorites);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Watch History
router.post('/history', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { movieId, title, poster } = req.body;
    
    user.watchHistory = user.watchHistory.filter(h => h.movieId !== String(movieId));
    user.watchHistory.unshift({ movieId: String(movieId), title, poster });
    
    // limit history to last 20
    if (user.watchHistory.length > 20) {
      user.watchHistory = user.watchHistory.slice(0, 20);
    }
    
    await user.save();
    res.json(user.watchHistory);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
