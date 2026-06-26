/* ==========================================================================
   HERO DUAL-AXIS SLIDER - Premier Schools Exhibition
   ========================================================================== */

class HeroSlider {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;

        this.slider = this.container.querySelector('.hero__slider');
        this.slides = Array.from(this.container.querySelectorAll('.hero__slide'));
        this.dotsContainer = this.container.querySelector('.hero__dots');
        this.prevBtn = this.container.querySelector('.hero__arrow--prev');
        this.nextBtn = this.container.querySelector('.hero__arrow--next');
        
        this.currentIndex = 0;
        this.autoplayInterval = null;
        this.autoplayDelay = 5000; // 5 seconds
        
        // Touch swipe variables
        this.startX = 0;
        this.endX = 0;
        this.minSwipeDistance = 50;

        this.init();
    }

    init() {
        if (this.slides.length === 0) return;

        // Build pagination dots dynamically if container exists
        this.createDots();
        
        // Initial setup for active slide
        this.updateSliderState();

        // Bind events
        this.prevBtn?.addEventListener('click', () => this.prevSlide());
        this.nextBtn?.addEventListener('click', () => this.nextSlide());
        
        // Autoplay management
        this.startAutoplay();
        this.container.addEventListener('mouseenter', () => this.stopAutoplay());
        this.container.addEventListener('mouseleave', () => this.startAutoplay());
        
        // Accessibility focus handling
        this.container.addEventListener('focusin', () => this.stopAutoplay());
        this.container.addEventListener('focusout', () => this.startAutoplay());
        this.container.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Touch gestures
        this.container.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        this.container.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });
    }

    createDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = '';
        
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('hero__dot');
            dot.setAttribute('type', 'button');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.setAttribute('aria-controls', `hero-slide-${index}`);
            dot.setAttribute('aria-current', index === 0 ? 'true' : 'false');
            dot.addEventListener('click', () => this.goToSlide(index));
            this.dotsContainer.appendChild(dot);
        });
        
        this.dots = Array.from(this.dotsContainer.querySelectorAll('.hero__dot'));
    }

    goToSlide(index) {
        if (index === this.currentIndex) return;
        
        // Set up index boundaries
        if (index < 0) {
            this.currentIndex = this.slides.length - 1;
        } else if (index >= this.slides.length) {
            this.currentIndex = 0;
        } else {
            this.currentIndex = index;
        }
        
        this.updateSliderState();
    }

    nextSlide() {
        this.goToSlide(this.currentIndex + 1);
    }

    prevSlide() {
        this.goToSlide(this.currentIndex - 1);
    }

    updateSliderState() {
        this.slides.forEach((slide, idx) => {
            slide.id = `hero-slide-${idx}`;
            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            slide.setAttribute('aria-label', `Slide ${idx + 1} of ${this.slides.length}`);
            
            const isCurrent = idx === this.currentIndex;
            
            // Set ARIA states
            slide.setAttribute('aria-hidden', (!isCurrent).toString());
            
            if (isCurrent) {
                slide.classList.add('hero__slide--active');
                slide.style.zIndex = '2';
                // Trigger dual-axis image animation inside the active slide
                this.animateImages(slide, true);
            } else {
                slide.classList.remove('hero__slide--active');
                slide.style.zIndex = '1';
                this.animateImages(slide, false);
            }
        });

        // Update Dots
        if (this.dots) {
            this.dots.forEach((dot, idx) => {
                const isCurrent = idx === this.currentIndex;
                dot.setAttribute('aria-current', isCurrent ? 'true' : 'false');
                if (isCurrent) {
                    dot.classList.add('hero__dot--active');
                } else {
                    dot.classList.remove('hero__dot--active');
                }
            });
        }

        // Announce change to Screen Readers using the header live-region
        const announcer = document.getElementById('sr-announcer');
        if (announcer) {
            announcer.textContent = `Slide ${this.currentIndex + 1} of ${this.slides.length} showing`;
        }
    }

    animateImages(slide, isActive) {
        // Reduced-motion support
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const images = slide.querySelectorAll('.capsule__img');
        
        images.forEach((img, idx) => {
            // Apply a vertical offset shift parallax depending on active state
            if (isActive) {
                // When slide comes active, we transition it back to standard position or shift it
                // Columns have alternate shifts (e.g. 1st shift up, 2nd shift down, 3rd shift up)
                const offset = idx % 2 === 0 ? '10px' : '-10px';
                img.style.transform = `scale(1.1) translateY(${offset})`;
            } else {
                // When inactive, we shift them to starting offset positions
                const offset = idx % 2 === 0 ? '-30px' : '30px';
                img.style.transform = `scale(1.15) translateY(${offset})`;
            }
        });
    }

    startAutoplay() {
        this.stopAutoplay();
        this.autoplayInterval = setInterval(() => this.nextSlide(), this.autoplayDelay);
    }

    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }

    handleKeyboard(e) {
        if (e.key === 'ArrowLeft') {
            this.prevSlide();
            e.preventDefault();
        } else if (e.key === 'ArrowRight') {
            this.nextSlide();
            e.preventDefault();
        }
    }

    handleTouchStart(e) {
        this.startX = e.touches[0].clientX;
    }

    handleTouchEnd(e) {
        this.endX = e.changedTouches[0].clientX;
        const deltaX = this.endX - this.startX;

        if (Math.abs(deltaX) > this.minSwipeDistance) {
            if (deltaX > 0) {
                this.prevSlide();
            } else {
                this.nextSlide();
            }
        }
    }
}

// Initialise the slider on page load
document.addEventListener('DOMContentLoaded', () => {
    new HeroSlider('.hero');
});
