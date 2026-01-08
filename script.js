document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    // --- Elements ---
    const progressBar = document.getElementById('progressBar');
    const slideNumberDisplay = document.getElementById('slideNumber');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // --- Core Function: Update UI ---
    function updateSlide() {
        slides.forEach((slide, index) => {
            // Reset Classes
            slide.classList.remove('active', 'prev');
            
            // Logic for transitions
            if (index === currentSlide) {
                slide.classList.add('active');
            } else if (index < currentSlide) {
                slide.classList.add('prev');
            }
        });

        // Update Progress Bar
        const progress = ((currentSlide + 1) / totalSlides) * 100;
        progressBar.style.width = `${progress}%`;

        // Update Slide Number Indicator
        slideNumberDisplay.textContent = currentSlide + 1;

        // Button State Logic (Optional: Opacity change)
        prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        prevBtn.style.cursor = currentSlide === 0 ? 'default' : 'pointer';
        
        nextBtn.style.opacity = currentSlide === totalSlides - 1 ? '0.5' : '1';
        nextBtn.style.cursor = currentSlide === totalSlides - 1 ? 'default' : 'pointer';
    }

    // --- Navigation Actions ---
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlide();
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlide();
        }
    }

    // --- Event Listeners ---
    
    // Click Events
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Keyboard Events
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'ArrowRight':
            case ' ': // Spacebar
            case 'Enter':
            case 'PageDown':
                e.preventDefault(); // Prevent scroll
                nextSlide();
                break;
            case 'ArrowLeft':
            case 'Backspace':
            case 'PageUp':
                e.preventDefault();
                prevSlide();
                break;
            case 'Home':
                currentSlide = 0;
                updateSlide();
                break;
            case 'End':
                currentSlide = totalSlides - 1;
                updateSlide();
                break;
        }
    });

    // Touch Swipe Support (Basic)
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const threshold = 50; // Minimum distance for swipe
        if (touchEndX < touchStartX - threshold) {
            nextSlide(); // Swipe Left -> Next
        }
        if (touchEndX > touchStartX + threshold) {
            prevSlide(); // Swipe Right -> Prev
        }
    }

    // --- Initialization ---
    updateSlide();
    
    // Auto-focus container to ensure keyboard works immediately (optional)
    window.focus();
});