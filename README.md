# Resourcexity — React + Vite SPA

Full conversion of the Resourcexity Laravel Blade site into a React + Vite Single Page Application.

## 📁 Project Structure

```
resourcexity-react/
├── index.html                  # Entry HTML (CDN links: Bootstrap, FA, Google Fonts)
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                # ReactDOM root render
    ├── App.jsx                 # BrowserRouter + Routes
    ├── index.css               # All styles (direct port of style.css)
    ├── hooks/
    │   └── useSiteEffects.js   # Reusable hooks (scroll reveal, lazy video, sticky nav)
    ├── pages/
    │   ├── Home.jsx            # Assembles all sections
    │   └── NotFound.jsx        # 404 page
    └── components/
        ├── Spinner.jsx         # Loading spinner (auto-hides after 800ms)
        ├── Navbar.jsx          # Sticky nav with smooth scroll
        ├── Hero.jsx            # Auto-advancing carousel (React state, no BS JS)
        ├── About.jsx           # About section
        ├── Services.jsx        # Services carousel (React state slider)
        ├── Process.jsx         # 4-step process section
        ├── WhyUs.jsx           # Why Choose Us / features grid
        ├── Projects.jsx        # Portfolio with tab filtering + video modal
        ├── VideoModal.jsx      # Custom video modal
        ├── Testimonials.jsx    # Testimonials slider (React state)
        ├── Counter.jsx         # Animated stats (IntersectionObserver per counter)
        ├── Contact.jsx         # Contact form (Web3Forms) + map
        └── Footer.jsx          # CTA + footer + back-to-top
```

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Add your assets
Copy your `assets/` folder into the `public/` directory:
```
public/
└── assets/
    ├── img/
    │   ├── logo.png
    │   ├── carousel-1.jpg
    │   ├── carousel-2.jpg
    │   ├── carousel-3.jpg
    │   ├── about-img.jpg
    │   ├── packages-1.png ... packages-5.png
    │   ├── ohhf.png, iyf.png, talentsphere.png, pgc.png
    │   ├── sads-1.jpg, sads-2.jpg
    │   ├── analysis-1.JPG, analysis-2.png
    │   ├── design-1.jpg, design-2.jpg
    │   ├── loading-placeholder.png
    │   └── subscribe-img.jpg
    └── video/
        ├── ecommerce.mp4
        ├── academy.mp4
        ├── cooperate.mp4
        ├── portfolio.mp4
        ├── data-1.MP4, data-2.MP4
        ├── dev-1.MP4, dev-2.MP4
        ├── design.MP4
        └── app-1.MP4
```

### 3. Configure Web3Forms
In `src/components/Contact.jsx`, replace the placeholder with your real key:
```js
access_key: 'YOUR_WEB3FORMS_ACCESS_KEY',
```
Get a free key at: https://web3forms.com

### 4. Run dev server
```bash
npm run dev
```
Open http://localhost:3000

### 5. Build for production
```bash
npm run build
```
Output goes to `dist/`. Deploy `dist/` to any static host (Netlify, Vercel, cPanel, etc.).

## 🔑 Key Differences from Blade Version

| Feature | Blade (original) | React + Vite |
|---|---|---|
| Routing | Laravel routes | React Router v6 |
| Carousel | Bootstrap JS + jQuery | React `useState` + `setInterval` |
| Services slider | Owl Carousel | React state slider |
| Testimonials | Owl Carousel | React state slider |
| Scroll reveal | Vanilla JS in footer | `IntersectionObserver` in `Home.jsx` |
| Lazy video | Vanilla JS in footer | `IntersectionObserver` hook in `Home.jsx` |
| Counter animation | Vanilla JS in footer | Per-counter `IntersectionObserver` in `Counter.jsx` |
| Contact form | Server-side POST | Web3Forms fetch API |
| Video modal | Bootstrap modal + JS | `VideoModal.jsx` React component |
| Back to top | jQuery | React `useEffect` + native scroll |

## 📦 Dependencies

- **react** + **react-dom** — UI
- **react-router-dom** — client-side routing (SPA)
- **vite** + **@vitejs/plugin-react** — build tooling

No jQuery. No Owl Carousel. No Bootstrap JS (only Bootstrap CSS via CDN).
