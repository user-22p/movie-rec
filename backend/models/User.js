const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  movieId: String,
  title: String,
  poster: String,
  timestamp: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  favorites: [movieSchema],
  watchHistory: [movieSchema]
});

module.exports = mongoose.model('User', userSchema);
