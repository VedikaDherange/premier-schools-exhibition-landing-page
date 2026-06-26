# Premier Schools Exhibition Landing Page

A production-ready, pixel-perfect, and fully responsive landing page for the "Premier Schools Exhibition" in Gurugram. This project is built completely framework-free using semantic HTML5, vanilla CSS3, and modern vanilla JavaScript (ES6+), complying with WCAG 2.2 AA accessibility standards.

---

## Folder Structure

```
project/
│
├── index.html                  # Main semantic HTML5 document
├── css/
│   ├── style.css               # Design system, layout variables, typography, and component bases
│   ├── responsive.css         # Breakpoint grids and fluid typographies using clamp()
│   └── animations.css         # Keyframes, continuous scrolling, scroll triggers, and reduced motion
│
├── js/
│   ├── hero-slider.js          # Controller for the dual-axis hero image/slideshow collage
│   ├── school-slider.js        # Controller for logo marquees and mobile school card swipe slider
│   ├── exhibition-slider.js    # Controller for the Exhibition Highlights carousel
│   └── main.js                 # App coordinator, form validator, and Intersection Observer reveals
│
└── assets/
    ├── images/                 # Generated realistic high-quality photography assets
    ├── icons/                  # Custom inline SVGs for layout icons
    └── logos/                  # Mock school brand seals
```

---

## Key Features & Architecture

### 1. Zero-Framework CSS & BEM Architecture
- Follows the **BEM (Block, Element, Modifier)** naming standard strictly to avoid selector pollution and ensure reusable styling rules (e.g. `.split-btn`, `.school-card`, `.exhibition-card`).
- Built entirely without Bootstrap, Tailwind, or utility frameworks. Uses custom CSS variables for color, spacing, radius, and shadows.

### 2. Dual-Axis Hero Slider & Image Collage
- Staggered layout of vertical capsule-masked images with custom floating animations running on different speeds.
- Employs **dual-axis transitions**: moving slides horizontally shifts the nested images vertically in the opposite direction (parallax-style movement).
- Full touch-swipe gestures, keyboard arrow control, and auto-play configuration.

### 3. Infinite Marquee Rows
- Two logo rows scrolling in opposite directions continuously.
- Implemented via GPU-accelerated CSS transforms (`translateX`) with dynamic element duplicating in JavaScript to ensure a seamless, non-choppy looping scroll.
- Pauses automatic translation on mouse-hover or keyboard-focus to allow screen readers to inspect links/items.

### 4. Accessibility Compliance (WCAG 2.2 AA)
- **Skip Link**: An invisible skip link at the top of tab index redirects keyboard users straight to `#main-content`.
- **Keyboard Navigation**: Full keyboard control (`Tab`, `Enter`, and horizontal `Arrow Keys`) for all slider carousels and burger dropdown drawers.
- **ARIA Integration**: Controls contain proper `role="region"`, `aria-roledescription="slide"`, `aria-hidden` toggles, `aria-current`, and `aria-live` announcer regions.
- **Reduced Motion Support**: Detects system settings via `@media (prefers-reduced-motion: reduce)`. Once active, all CSS float/marquee animations stop, transitions become instantaneous, and JavaScript autoplay/scrolling halts.
- **Form Validation**: Enquiry form fields contain visible `<label>` tags, custom invalid tooltip alerts, `aria-invalid` values, and automatic error focus-shifting.

### 5. Performance Optimizations
- Fully inline responsive SVG assets to eliminate external icon font loading latencies (like Font Awesome).
- Animations limited strictly to GPU-accelerated operations (`transform` and `opacity`) to bypass layout thrashing and maintain 60FPS scrolling.
- Images include `loading="lazy"` attributes for off-screen grids.

---

## How to Run the Project

Since this landing page is built purely with vanilla static assets, you can run it in two ways:

1. **Directly Open**: Double-click `index.html` to open it in any modern browser (Chrome, Firefox, Safari, Edge).
2. **Local Development Server**: Run a lightweight server (e.g. VS Code Live Server, Python HTTP Server, or npm `http-server`) to test lazy loading and asset paths in a production-like environment:
   ```bash
   # Python 3
   python -m http-server 8000
   
   # Node.js http-server
   npx http-server
   ```
   Open `http://localhost:8000` or `http://localhost:8080` in your web browser.
