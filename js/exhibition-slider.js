/* ==========================================================================
   EXHIBITION HIGHLIGHTS CAROUSEL
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    const section   = document.querySelector('.exhibition-section');
    if (!section) return;

    const container = section.querySelector('.exhibition-slider__container');
    const track     = section.querySelector('.exhibition-slider__track');
    const cards     = Array.from(section.querySelectorAll('.exhibition-card'));
    const dotsEl    = section.querySelector('.exhibition-controls__dots');
    const prevBtn   = section.querySelector('.exhibition-controls__btn--prev');
    const nextBtn   = section.querySelector('.exhibition-controls__btn--next');

    if (!track || cards.length === 0) return;

    const GAP = 24; // matches CSS gap
    let current  = 0;
    let visible  = 3;
    let touchX   = 0;

    // ── Helpers ──────────────────────────────────────────────
    const getVisible = () => {
        const w = window.innerWidth;
        if (w >= 1024) return 3;
        if (w >= 768)  return 2;
        return 1;
    };

    const announce = (msg) => {
        const el = document.getElementById('sr-announcer');
        if (el) { el.textContent = ''; setTimeout(() => el.textContent = msg, 50); }
    };

    // ── Dots ─────────────────────────────────────────────────
    const buildDots = () => {
        if (!dotsEl) return;
        dotsEl.innerHTML = '';
        const steps = Math.max(1, cards.length - visible + 1);
        for (let i = 0; i < steps; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'exhibition-controls__dot' + (i === 0 ? ' exhibition-controls__dot--active' : '');
            dot.setAttribute('aria-label', `Highlight group ${i + 1}`);
            dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
            dot.addEventListener('click', () => goTo(i));
            dotsEl.appendChild(dot);
        }
    };

    // ── Go to slide ───────────────────────────────────────────
    const goTo = (idx) => {
        const max = Math.max(0, cards.length - visible);
        current = Math.max(0, Math.min(idx, max));

        // Measure card width from DOM (after render)
        const cardW = cards[0].getBoundingClientRect().width;
        const shift = current * (cardW + GAP);
        track.style.transform = `translateX(${-shift}px)`;

        // Dots
        const dots = dotsEl ? dotsEl.querySelectorAll('.exhibition-controls__dot') : [];
        dots.forEach((d, i) => {
            const active = i === current;
            d.classList.toggle('exhibition-controls__dot--active', active);
            d.setAttribute('aria-current', active ? 'true' : 'false');
        });

        // Card ARIA
        cards.forEach((c, i) => {
            const inView = i >= current && i < current + visible;
            c.setAttribute('aria-hidden', inView ? 'false' : 'true');
            c.setAttribute('tabindex', inView ? '0' : '-1');
        });

        announce(`Showing highlight ${current + 1} of ${Math.max(1, cards.length - visible + 1)}`);
    };

    const next = () => goTo(current < cards.length - visible ? current + 1 : 0);
    const prev = () => goTo(current > 0 ? current - 1 : Math.max(0, cards.length - visible));

    // ── Init / resize ─────────────────────────────────────────
    const init = () => {
        visible = getVisible();
        buildDots();
        goTo(Math.min(current, Math.max(0, cards.length - visible)));
    };

    init();

    // ── Event bindings ────────────────────────────────────────
    prevBtn?.addEventListener('click', prev);
    nextBtn?.addEventListener('click', next);

    // Keyboard
    container.setAttribute('tabindex', '0');
    container.setAttribute('role', 'region');
    container.setAttribute('aria-label', 'Exhibition highlights slideshow');
    container.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft')  { prev(); e.preventDefault(); }
        if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
    });

    // Touch swipe
    container.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    container.addEventListener('touchend',   (e) => {
        const diff = touchX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    }, { passive: true });

    // Resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(init, 150);
    });

    // Optional: autoplay
    let autoplay;
    const startAutoplay = () => { autoplay = setInterval(next, 6000); };
    const stopAutoplay  = () => clearInterval(autoplay);

    startAutoplay();
    section.addEventListener('mouseenter', stopAutoplay);
    section.addEventListener('mouseleave', startAutoplay);
    section.addEventListener('focusin',    stopAutoplay);
    section.addEventListener('focusout',   startAutoplay);
});
