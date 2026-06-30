const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const imageCards = Array.from(document.querySelectorAll('.image-card'));
const categoryButtons = document.querySelectorAll('.category-button');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const filterSelect = document.getElementById('filterSelect');

let currentIndex = 0;
let activeCategory = 'all';

const buildImageList = () => {
  const visibleItems = galleryItems.filter((item) => {
    return activeCategory === 'all' || item.dataset.category === activeCategory;
  });
  return visibleItems.map((item) => item.querySelector('img'));
};

const imageList = () => buildImageList();

const openLightbox = (index) => {
  const images = imageList();
  if (!images.length) return;
  currentIndex = index;
  const image = images[currentIndex];
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxImage.style.filter = filterSelect.value;
  lightbox.classList.add('show');
  lightbox.setAttribute('aria-hidden', 'false');
};

const closeLightbox = () => {
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden', 'true');
};

const updateLightboxIndex = (direction) => {
  const images = imageList();
  if (!images.length) return;
  currentIndex = (currentIndex + direction + images.length) % images.length;
  const image = images[currentIndex];
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
};

imageCards.forEach((card) => {
  card.addEventListener('click', () => {
    const index = parseInt(card.dataset.index, 10);
    const images = imageList();
    const visibleImages = images.map((img) => img.src);
    const selectedSrc = galleryItems[index].querySelector('img').src;
    const selectedIndex = visibleImages.indexOf(selectedSrc);
    openLightbox(selectedIndex >= 0 ? selectedIndex : 0);
  });
});

categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    categoryButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.category;
    galleryItems.forEach((item) => {
      const matches = activeCategory === 'all' || item.dataset.category === activeCategory;
      item.style.display = matches ? 'block' : 'none';
    });
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => updateLightboxIndex(-1));
lightboxNext.addEventListener('click', () => updateLightboxIndex(1));
filterSelect.addEventListener('change', () => {
  lightboxImage.style.filter = filterSelect.value;
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target === document.querySelector('.lightbox-backdrop')) {
    closeLightbox();
  }
});

window.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('show')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') updateLightboxIndex(1);
  if (event.key === 'ArrowLeft') updateLightboxIndex(-1);
});
