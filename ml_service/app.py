from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)
CORS(app)

# Load dataset
try:
    movies_df = pd.read_csv('sample_movies.csv')
    movies_df['combined_features'] = movies_df['genre'].fillna('') + " " + movies_df['overview'].fillna('') + " " + movies_df['cast'].fillna('')
    
    tfidf = TfidfVectorizer(stop_words='english')
    tfidf_matrix = tfidf.fit_transform(movies_df['combined_features'])
    cosine_sim = cosine_similarity(tfidf_matrix, tfidf_matrix)
    print("Dataset loaded and model trained successfully.")
except Exception as e:
    print(f"Error loading dataset or calculating similarity: {e}")
    movies_df = pd.DataFrame()

def get_recommendations(title, cosine_sim=cosine_sim):
    # Case insensitive matching
    idx_list = movies_df.index[movies_df['title'].str.lower() == title.lower()].tolist()
    if not idx_list:
        return []
    idx = idx_list[0]
    sim_scores = list(enumerate(cosine_sim[idx]))
    sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
    sim_scores = sim_scores[1:6]  # Top 5 similar movies
    movie_indices = [i[0] for i in sim_scores]
    return movies_df.iloc[movie_indices][['id', 'title', 'genre', 'overview', 'poster']].to_dict('records')

@app.route('/recommend', methods=['GET'])
def recommend():
    movie = request.args.get('movie')
    if not movie:
        return jsonify({"error": "Movie parameter is required"}), 400
    
    if movies_df.empty:
        return jsonify({"error": "Dataset not loaded"}), 500

    recommendations = get_recommendations(movie)
    if not recommendations:
        return jsonify({"message": "Movie not found or no recommendations available", "recommendations": []}), 404
    
    return jsonify({"recommendations": recommendations})

@app.route('/movies', methods=['GET'])
def get_all_movies():
    if movies_df.empty:
        return jsonify([])
    return jsonify(movies_df[['id', 'title', 'genre', 'overview', 'poster']].to_dict('records'))

if __name__ == '__main__':
    app.run(port=5000, debug=True)
