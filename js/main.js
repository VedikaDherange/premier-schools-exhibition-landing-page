/* ==========================================================================
   MAIN JS COORDINATOR - Premier Schools Exhibition
   Handles: Skip link, mobile menu, IntersectionObserver reveals, form validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ──────────────────────────────────────────────────────────
    // 1. SKIP LINK
    // ──────────────────────────────────────────────────────────
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            const target = document.querySelector(skipLink.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    }

    // ──────────────────────────────────────────────────────────
    // 2. MOBILE BURGER MENU
    // ──────────────────────────────────────────────────────────
    const burgerBtn  = document.querySelector('.header__burger');
    const navMenu    = document.querySelector('.header__nav');
    const navLinks   = document.querySelectorAll('.header__link');

    if (burgerBtn && navMenu) {
        const openMenu  = () => {
            burgerBtn.classList.add('header__burger--active');
            navMenu.classList.add('header__nav--active');
            burgerBtn.setAttribute('aria-expanded', 'true');
        };
        const closeMenu = () => {
            burgerBtn.classList.remove('header__burger--active');
            navMenu.classList.remove('header__nav--active');
            burgerBtn.setAttribute('aria-expanded', 'false');
        };
        const toggleMenu = () => {
            burgerBtn.classList.contains('header__burger--active') ? closeMenu() : openMenu();
        };

        burgerBtn.addEventListener('click', toggleMenu);
        navLinks.forEach(link => link.addEventListener('click', closeMenu));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('header__nav--active')) {
                closeMenu();
                burgerBtn.focus();
            }
        });
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // ──────────────────────────────────────────────────────────
    // 3. INTERSECTION OBSERVER — SCROLL REVEALS
    // ──────────────────────────────────────────────────────────
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll('.reveal');

    if (prefersReducedMotion) {
        revealEls.forEach(el => el.classList.add('reveal--active'));
    } else {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--active');
                    obs.unobserve(entry.target);
                }
            });
        }, { root: null, rootMargin: '0px', threshold: 0.12 });

        revealEls.forEach(el => observer.observe(el));
    }

    // ──────────────────────────────────────────────────────────
    // 4. ENQUIRY FORM VALIDATION
    // ──────────────────────────────────────────────────────────
    const form = document.getElementById('enquiryForm');

    const announce = (msg) => {
        const region = document.getElementById('sr-announcer');
        if (region) { region.textContent = ''; setTimeout(() => { region.textContent = msg; }, 50); }
    };

    const showError = (input, errorEl, msg) => {
        const group = input.closest('.enquiry-form__group');
        group.classList.add('enquiry-form__group--error');
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) {
            errorEl.id = errorEl.id || (input.id + '_err');
            errorEl.textContent = msg;
            input.setAttribute('aria-describedby', errorEl.id);
        }
    };

    const clearError = (input, errorEl) => {
        const group = input.closest('.enquiry-form__group');
        group.classList.remove('enquiry-form__group--error');
        input.setAttribute('aria-invalid', 'false');
        input.removeAttribute('aria-describedby');
        if (errorEl) errorEl.textContent = '';
    };

    const validateField = (input) => {
        const errorEl = input.closest('.enquiry-form__group').querySelector('.enquiry-form__error');
        const val = input.value.trim();

        if (input.id === 'parentName') {
            if (val.length < 2) { showError(input, errorEl, 'Name must be at least 2 characters.'); return false; }
        }
        if (input.id === 'parentPhone') {
            if (!/^[6-9]\d{9}$/.test(val)) { showError(input, errorEl, 'Enter a valid 10-digit Indian mobile number.'); return false; }
        }
        if (input.id === 'childGrade') {
            if (!val) { showError(input, errorEl, 'Please select a grade.'); return false; }
        }
        clearError(input, errorEl);
        return true;
    };

    if (form) {
        // Live validation on blur
        form.querySelectorAll('.enquiry-form__input').forEach(input => {
            input.addEventListener('blur', () => validateField(input));
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = Array.from(form.querySelectorAll('.enquiry-form__input'));
            const results = inputs.map(inp => validateField(inp));
            const isValid = results.every(Boolean);

            if (!isValid) {
                announce('Form has errors. Please review highlighted fields.');
                const firstInvalid = form.querySelector('[aria-invalid="true"]');
                firstInvalid?.focus();
                return;
            }

            // SUCCESS
            announce('Thank you! Your enquiry has been submitted. We will contact you shortly.');
            showSuccessModal();
            form.reset();
            inputs.forEach(inp => inp.setAttribute('aria-invalid', 'false'));
        });
    }

    function showSuccessModal() {
        const overlay = document.createElement('div');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'success-title');
        overlay.style.cssText = [
            'position:fixed', 'inset:0', 'z-index:9999',
            'background:rgba(10,25,47,0.88)', 'display:flex',
            'align-items:center', 'justify-content:center',
            'backdrop-filter:blur(6px)', '-webkit-backdrop-filter:blur(6px)'
        ].join(';');

        overlay.innerHTML = `
          <div style="background:#fff;border-radius:16px;padding:48px 40px;max-width:440px;width:90%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.2);">
            <div style="width:72px;height:72px;background:#FEF3C7;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;color:#F59E0B;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
            </div>
            <h3 id="success-title" style="font-family:'Outfit',sans-serif;font-size:1.6rem;color:#1E1B4B;margin-bottom:12px;">Enquiry Submitted!</h3>
            <p style="color:#4B5563;margin-bottom:28px;line-height:1.6;">Thank you! Our admissions counsellors will contact you shortly to assist with school selection.</p>
            <button id="success-close" type="button"
              style="display:flex;align-items:center;margin:0 auto;font-family:'Outfit',sans-serif;font-weight:700;font-size:0.875rem;letter-spacing:0.05em;text-transform:uppercase;cursor:pointer;border:none;background:transparent;padding:0;">
              <span style="background:#1E1B4B;color:#fff;width:48px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:4px 0 0 4px;">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </span>
              <span style="background:#fff;color:#1E1B4B;border:1px solid #1E1B4B;border-left:none;padding:0 24px;height:48px;display:flex;align-items:center;border-radius:0 4px 4px 0;">Close Window</span>
            </button>
          </div>`;

        document.body.appendChild(overlay);
        const closeBtn = overlay.querySelector('#success-close');
        closeBtn.focus();

        const destroy = () => document.body.removeChild(overlay);
        closeBtn.addEventListener('click', destroy);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) destroy(); });
        overlay.addEventListener('keydown', (e) => { if (e.key === 'Escape') destroy(); });
    }

    // ──────────────────────────────────────────────────────────
    // 5. STICKY HEADER SHADOW ON SCROLL
    // ──────────────────────────────────────────────────────────
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.10)';
            } else {
                header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
            }
        }, { passive: true });
    }
});
