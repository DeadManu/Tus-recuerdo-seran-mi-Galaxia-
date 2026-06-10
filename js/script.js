// script.js
// Genera la animación de las fotos y controla la música de fondo.
document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.getElementById('gallery');
  const musicButton = document.getElementById('music-button');
  const audio = document.getElementById('bg-music');

  // Crear un cielo lleno de estrellas parpadeantes
  const starContainer = document.getElementById('star-container');
  const numStars = 150;
  for (let i = 0; i < numStars; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    // tamaño de 1 a 3 píxeles
    const size = 1 + Math.random() * 2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    // posición aleatoria en la pantalla
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    // duración de parpadeo aleatoria entre 1.5 y 3.5 segundos
    const duration = 1.5 + Math.random() * 2;
    star.style.animationDuration = `${duration}s`;
    // retraso aleatorio para que no parpadeen a la vez
    const delay = Math.random() * 3;
    star.style.animationDelay = `${delay}s`;
    starContainer.appendChild(star);
  }

  // Crear elementos de imagen para cada foto en PHOTOS con posiciones aleatorias
  PHOTOS.forEach((path) => {
    const img = document.createElement('img');
    img.src = path;
    img.className = 'gallery-photo';
    // tamaño aleatorio entre 80 y 180 píxeles de ancho
    const size = 80 + Math.random() * 100;
    img.style.width = `${size}px`;
    // posición horizontal aleatoria
    const left = Math.random() * 100;
    img.style.left = `${left}%`;
    // duración de animación aleatoria (20 a 40 segundos)
    const duration = 20 + Math.random() * 20;
    img.style.animationDuration = `${duration}s`;
    // retraso aleatorio antes de empezar a caer (0 a 20 segundos)
    const delay = Math.random() * 20;
    img.style.animationDelay = `${delay}s`;
    gallery.appendChild(img);
  });

  // Manejar el botón de música
  musicButton.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      musicButton.textContent = '❚❚ Detener música';
    } else {
      audio.pause();
      musicButton.textContent = '♪ Música triste';
    }
  });
});
