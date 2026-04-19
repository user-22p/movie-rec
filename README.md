# StreamLine Movie Recommendation System

A full-stack movie recommendation platform built with the MERN stack and a Python ML microservice using TF-IDF & Cosine Similarity.

## Folder Structure

- `frontend/`: React + Vite frontend setup.
- `backend/`: Node.js + Express backend setup.
- `ml_service/`: Python Flask ML recommendation API.

## Setup Instructions

### 1. ML Service (Python)
1. Navigate to the `ml_service` folder:
   ```bash
   cd ml_service
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask server:
   ```bash
   python app.py
   ```
   > The API will run on `http://127.0.0.1:5000`

### 2. Backend (Node.js/Express)
1. Ensure MongoDB is installed and running locally on port 27017, or update `MONGO_URI` in `backend/.env`.
2. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   > The server will run on `http://localhost:4000`

### 3. Frontend (React/Vite)
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   > The app will run on `http://localhost:5173`

## Features

- **Personalized Recommendations**: Type any movie name like "Inception" or "Avatar" to get similar recommendations from the ML engine.
- **User Authentication**: Secure JWT-based Login and Registration.
- **Favorites & History**: Save movies to favorites, and keep track of recently watched movies.
- **Modern UI**: Smooth animations, robust loading states, dark mode default aesthetics.

Enjoy!
