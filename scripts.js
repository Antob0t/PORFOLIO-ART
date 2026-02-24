let currentSlides = {};

function changeSlide(direction, galleryId) {
    if (currentSlides[galleryId] === undefined) {
        currentSlides[galleryId] = 0;
    }

    const gallery = document.querySelector(`.gallery[data-gallery="${galleryId}"]`);
    const container = gallery.querySelector('.gallery-images');
    const slides = gallery.querySelectorAll('.gallery-image');
    const totalSlides = slides.length;

    currentSlides[galleryId] += direction;

    if (currentSlides[galleryId] >= totalSlides) {
        currentSlides[galleryId] = 0;
    } else if (currentSlides[galleryId] < 0) {
        currentSlides[galleryId] = totalSlides - 1;
    }

    const offset = -currentSlides[galleryId] * 100;
    container.style.transform = `translateX(${offset}%)`;
}