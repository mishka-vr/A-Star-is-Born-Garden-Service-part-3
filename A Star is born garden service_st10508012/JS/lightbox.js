// ===== Lightbox gallery script =====
document.addEventListener('DOMContentLoaded', function () {
    const triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        lightboxImage.src = triggers[currentIndex].src;
        lightboxImage.alt = triggers[currentIndex].alt || '';
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden'; // stop background scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % triggers.length;
        lightboxImage.src = triggers[currentIndex].src;
        lightboxImage.alt = triggers[currentIndex].alt || '';
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + triggers.length) % triggers.length;
        lightboxImage.src = triggers[currentIndex].src;
        lightboxImage.alt = triggers[currentIndex].alt || '';
    }

    // Open lightbox when an image is clicked
    triggers.forEach((img, index) => {
        img.addEventListener('click', () => openLightbox(index));
    });

    // Close button
    closeBtn.addEventListener('click', closeLightbox);

    // Next / prev buttons
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Click outside the image (on the dark overlay) closes it
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard support: Escape closes, arrows navigate
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('is-open')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
});
