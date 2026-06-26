/* ==========================================================================
   SCHOOL LOGOS MARQUEE + MOBILE CARD SLIDER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ──────────────────────────────────────────────────────────
    // 1. MARQUEE — clone items for seamless infinite loop
    // ──────────────────────────────────────────────────────────
    document.querySelectorAll('.marquee__track').forEach(track => {
        const originals = Array.from(track.children);
        // Clone twice so animation can loop smoothly
        originals.forEach(child => {
            const clone = child.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        });
        originals.forEach(child => {
            const clone = child.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        });
    });

    // Pause marquees on hover / focus (already handled by CSS :hover, adding JS for robustness)
    document.querySelectorAll('.marquee').forEach(marquee => {
        const track = marquee.querySelector('.marquee__track');
        if (!track) return;
        const pause  = () => track.style.animationPlayState = 'paused';
        const resume = () => {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
                track.style.animationPlayState = 'running';
        };
        marquee.addEventListener('mouseenter', pause);
        marquee.addEventListener('mouseleave', resume);
        marquee.addEventListener('focusin',    pause);
        marquee.addEventListener('focusout',   resume);
    });

    // ──────────────────────────────────────────────────────────
    // 2. MOBILE SCHOOL CARD TOUCH SLIDER
    // ──────────────────────────────────────────────────────────
    const wrapper = document.querySelector('.school-slider-wrapper');
    if (!wrapper) return;

    const slider      = wrapper.querySelector('.school-slider');
    const track       = wrapper.querySelector('.school-slider__track');
    const cards       = Array.from(wrapper.querySelectorAll('.school-card'));
    const dotsEl      = wrapper.querySelector('.school-slider__dots');
    const prevBtn     = wrapper.querySelector('.school-slider__btn--prev');
    const nextBtn     = wrapper.querySelector('.school-slider__btn--next');

    let current   = 0;
    let touchX    = 0;
    let isDragging = false;

    // Build dots
    const buildDots = () => {
        if (!dotsEl) return;
        dotsEl.innerHTML = '';
        cards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'school-slider__dot' + (i === 0 ? ' school-slider__dot--active' : '');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
            dot.addEventListener('click', () => goTo(i));
            dotsEl.appendChild(dot);
        });
    };

    const goTo = (idx) => {
        current = Math.max(0, Math.min(idx, cards.length - 1));

        // Slide by percentage of slider container width
        const sliderWidth = slider.getBoundingClientRect().width;
        track.style.transform = `translateX(${-current * sliderWidth}px)`;

        // Update dots
        const dots = dotsEl ? dotsEl.querySelectorAll('.school-slider__dot') : [];
        dots.forEach((d, i) => {
            const active = i === current;
            d.classList.toggle('school-slider__dot--active', active);
            d.setAttribute('aria-current', active ? 'true' : 'false');
        });

        // Update cards aria
        cards.forEach((c, i) => {
            const vis = i === current;
            c.setAttribute('aria-hidden', vis ? 'false' : 'true');
        });

        // Announce
        const ann = document.getElementById('sr-announcer');
        if (ann) ann.textContent = `Card ${current + 1} of ${cards.length}: ${cards[current].querySelector('h3')?.textContent || ''}`;
    };

    // Set initial card widths on resize (they must match slider width)
    const setCardWidths = () => {
        const w = slider.getBoundingClientRect().width;
        cards.forEach(c => { c.style.minWidth = w + 'px'; });
        // Re-apply position after resize
        track.style.transform = `translateX(${-current * w}px)`;
    };

    const init = () => {
        if (window.innerWidth > 767) return;
        buildDots();
        setCardWidths();
        goTo(0);
    };

    // Prev / next buttons
    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));

    // Keyboard
    slider.setAttribute('tabindex', '0');
    slider.setAttribute('role', 'region');
    slider.setAttribute('aria-label', 'School categories carousel');
    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft')  { goTo(current - 1); e.preventDefault(); }
        if (e.key === 'ArrowRight') { goTo(current + 1); e.preventDefault(); }
    });

    // Touch swipe
    slider.addEventListener('touchstart', (e) => {
        touchX    = e.touches[0].clientX;
        isDragging = true;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        const diff = touchX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) diff > 0 ? goTo(current + 1) : goTo(current - 1);
        isDragging = false;
    }, { passive: true });

    // Resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth <= 767) {
                setCardWidths();
            } else {
                // Reset on desktop
                track.style.transform = '';
                cards.forEach(c => { c.style.minWidth = ''; });
            }
        }, 150);
    });

    init();
});
