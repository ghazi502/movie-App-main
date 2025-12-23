const API_KEY = 'YOUR_TMDB_API_KEY'; // You'll need to get this from https://www.themoviedb.org/settings/api
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// DOM Elements
const moviesGrid = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');

// For demo purposes - using a demo API key or fallback data
const DEMO_MOVIES = [
    {
        id: 1,
        title: "The Shawshank Redemption",
        poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
        vote_average: 9.3,
        release_date: "1994-09-23",
        overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
    },
    {
        id: 2,
        title: "The Godfather",
        poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        vote_average: 9.2,
        release_date: "1972-03-14",
        overview: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
    },
    {
        id: 3,
        title: "Pulp Fiction",
        poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        vote_average: 8.9,
        release_date: "1994-10-14",
        overview: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption."
    }
];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadMovies();
    
    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
});

async function loadMovies(query = '') {
    showLoading();
    hideError();
    
    try {
        let movies;
        
        if (API_KEY === 'YOUR_TMDB_API_KEY') {
            // Use demo data if no API key is provided
            movies = DEMO_MOVIES.filter(movie => 
                movie.title.toLowerCase().includes(query.toLowerCase())
            );
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
        } else {
            // Real API call
            const endpoint = query ? 
                `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}` :
                `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
            
            const response = await fetch(endpoint);
            const data = await response.json();
            movies = data.results;
        }
        
        displayMovies(movies);
    } catch (error) {
        showError('Failed to load movies. Please try again later.');
        console.error('Error loading movies:', error);
    } finally {
        hideLoading();
    }
}

function displayMovies(movies) {
    if (!movies || movies.length === 0) {
        moviesGrid.innerHTML = '<div class="error-message">No movies found. Try a different search.</div>';
        return;
    }
    
    const moviesHTML = movies.map(movie => `
        <div class="movie-card" onclick="showMovieDetails(${movie.id})">
            <img 
                src="${movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : 'https://via.placeholder.com/500x750/667eea/ffffff?text=No+Image'}" 
                alt="${movie.title}"
                class="movie-poster"
                loading="lazy"
            >
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-details">
                    <span class="movie-rating">
                        <i class="fas fa-star"></i> ${movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                    </span>
                    <span class="movie-year">${movie.release_date ? movie.release_date.substring(0,4) : 'TBA'}</span>
                </div>
                <p class="movie-overview">${movie.overview || 'No description available.'}</p>
            </div>
        </div>
    `).join('');
    
    moviesGrid.innerHTML = moviesHTML;
}

function handleSearch() {
    const query = searchInput.value.trim();
    loadMovies(query);
}

function showMovieDetails(movieId) {
    alert(`Movie ID: ${movieId}\n\nIn a full implementation, this would open a detailed view or modal with more information about the movie.`);
}

function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}

// Fallback function to get demo poster images
function getDemoPosterUrl(movieId) {
    const posters = {
        1: "https://via.placeholder.com/500x750/667eea/ffffff?text=Shawshank+Redemption",
        2: "https://via.placeholder.com/500x750/764ba2/ffffff?text=The+Godfather",
        3: "https://via.placeholder.com/500x750/f093fb/ffffff?text=Pulp+Fiction"
    };
    return posters[movieId] || "https://via.placeholder.com/500x750/cccccc/ffffff?text=No+Image";
}