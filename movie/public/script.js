const moodInput = document.getElementById('mood-input');
const getMoviesBtn = document.getElementById('get-movies-btn');
const moviesGrid = document.getElementById('movies-grid');
const suggestBtn = document.getElementById('suggest-btn');
const recommendationDiv = document.getElementById('recommendation');
const comparisonDiv = document.getElementById('comparison');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');

let movies = [];

// 🎬 GET MOVIES
getMoviesBtn.addEventListener('click', async () => {
  const mood = moodInput.value.trim();

  if (!mood) {
    showError('Please enter a mood.');
    return;
  }

  showLoading();
  clearUI();

  try {
    const res = await fetch('/api/movies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mood })
    });

    const data = await res.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid response');
    }

    movies = data;
    displayMovies();

  } catch (err) {
    console.error(err);
    showError('Failed to fetch movies.');
  }

  hideLoading();
});


// 🤖 AI RECOMMENDATION
suggestBtn.addEventListener('click', async () => {
  if (movies.length === 0) {
    showError('Please get movies first.');
    return;
  }

  showLoading();

  try {
    const res = await fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mood: moodInput.value.trim(),
        movies
      })
    });

    const data = await res.json();

    displayRecommendation(data.recommendation || "No recommendation");

    displayComparison();

  } catch (err) {
    console.error(err);
    showError('Failed to get recommendation.');
  }

  hideLoading();
});


// 🎬 DISPLAY MOVIES
function displayMovies() {
  moviesGrid.innerHTML = '';

  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
      <img src="${movie.poster !== 'N/A' ? movie.poster : 'https://via.placeholder.com/250x300'}">
      <h3>${movie.title}</h3>
      <p>📅 ${movie.year}</p>
      <p>⭐ ${movie.rating}</p>
      <p>${movie.plot}</p>
    `;

    moviesGrid.appendChild(card);
  });
}


// 🤖 DISPLAY AI (🔥 FIXED HERE)
function displayRecommendation(text) {
  recommendationDiv.innerHTML = `
    <h3>🎯 AI Recommendation</h3>
    <pre style="white-space: pre-wrap; font-family: Arial;">
${text}
    </pre>
  `;
}


// ⚖️ COMPARISON
function displayComparison() {
  if (movies.length < 2) return;

  comparisonDiv.innerHTML = '<h3>📊 Comparison</h3>';

  movies.slice(0, 3).forEach(movie => {
    comparisonDiv.innerHTML += `
      <p><strong>${movie.title}</strong> ⭐ ${movie.rating}</p>
    `;
  });
}


// 🧹 CLEAR UI
function clearUI() {
  moviesGrid.innerHTML = '';
  recommendationDiv.innerHTML = '';
  comparisonDiv.innerHTML = '';
}


// ⏳ LOADING
function showLoading() {
  loading.style.display = "block";
}

function hideLoading() {
  loading.style.display = "none";
}


// ❌ ERROR
function showError(msg) {
  errorDiv.textContent = msg;
  errorDiv.style.display = "block";

  setTimeout(() => {
    errorDiv.style.display = "none";
  }, 3000);
}