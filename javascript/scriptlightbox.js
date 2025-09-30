document.addEventListener('DOMContentLoaded', () => {
  const imgs = Array.from(document.querySelectorAll('.gallery img'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const caption = document.getElementById('caption');
  let currentIndex = 0;

  if (!imgs.length) return;

  imgs.forEach((img, i) => {
    img.addEventListener('click', () => openLightbox(i));
  });

  function openLightbox(index) {
    const img = imgs[index];
    lightbox.style.display = 'flex';
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    caption.textContent = img.alt || '';
    currentIndex = index;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  // cerrar al clickear el fondo (no cuando clickeás la imagen)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // cerrar con Escape / navegar con flechas
  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display !== 'flex') return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') openLightbox((currentIndex + 1) % imgs.length);
    if (e.key === 'ArrowLeft') openLightbox((currentIndex - 1 + imgs.length) % imgs.length);
  });
});

// Selecciono elementos
const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxInfo = document.querySelector('.lightbox-info');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;

// Función para abrir imagen
function openLightbox(index) {
  lightbox.style.display = 'flex';
  lightboxImg.src = images[index].src;
  lightboxInfo.textContent = images[index].alt;
  currentIndex = index;
}

// Evento click en imágenes
images.forEach((img, index) => {
  img.addEventListener('click', () => openLightbox(index));
});

// Cerrar
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Cerrar al hacer clic fuera de la imagen
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

// Siguiente
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  openLightbox(currentIndex);
});

// Anterior
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openLightbox(currentIndex);
});

// Navegar con teclado (flechas y ESC)
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % images.length;
      openLightbox(currentIndex);
    }
    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      openLightbox(currentIndex);
    }
    if (e.key === 'Escape') {
      lightbox.style.display = 'none';
    }
  }
});
