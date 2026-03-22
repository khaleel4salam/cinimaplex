const favoritesFeed = document.getElementById('favorites-feed');
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Render Favorites
function renderFavorites() {
  if (favorites.length === 0) {
    favoritesFeed.innerHTML = `<p style="color: white; text-align: center;">You have no favorite movies yet.</p>`;
    return;
  }

  favorites.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');
    movieCard.innerHTML = `
    <img src="${IMG_URL}${movie.poster_path}" alt="${movie.title}">
    <h5>${movie.title}</h5>
    <button class="remove-btn" data-movie-id="${movie.id}">Remove</button>
    `;

    const removeBtn = movieCard.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
      removeFavorite(movie.id);
    });

    favoritesFeed.appendChild(movieCard);
  });

  // Redirect on Movie Card Click
  movieCard.addEventListener('click', () => {
      window.location.href = `movie.html?id=${movie.id}`;
    });
}

// Remove Favorite function
function removeFavorite(movieId) {
  const updatedFavorites = favorites.filter(movie => movie.id !== movieId);
  localStorage.setItem('favorites', JSON.stringify(updatedFavorites)); 
  window.location.reload(); 
}

renderFavorites();