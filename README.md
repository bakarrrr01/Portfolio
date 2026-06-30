# Abubakar Ishaq - Personal Portfolio Website

A premium, highly interactive, and responsive portfolio website designed for **Abubakar Ishaq (Software Engineer)**. 

Built using modern frontend standards: **semantic HTML5**, **modular ES6+ JavaScript**, and **Vanilla CSS3** featuring advanced design tokens, glassmorphism elements, high-performance canvas particles, GSAP-driven scroll entry animations, and dual theme support (Dark/Light).

---

## 🚀 Key Features Implemented

- **Dual-Theme Mode**: Dark-first theme with transition animations and preference persistence via `localStorage`.
- **Canvas Particle Field**: Interaction-responsive particle field that bounces on viewport boundaries and repels from the mouse cursor.
- **Custom Cursor Interpolation**: A smooth tracking pointer dot and circular lag outline that grows when hovering over interactive tags.
- **Micro-Animations**: Underline slide animations, button ripple clicks, timeline entry scrolls, and statistical counters.
- **Live Search & Filter**: Real-time project dashboard queries and tag filtering with fluid grid transitions.
- **Certificate Lightbox Modal**: Seamless popups for viewing academic credentials without external redirects.
- **Form Verification & Toasts**: Double-layer validation (HTML5 and regex JS checks) on inputs with dynamic success toast notifications.
- **Accessible Layout**: Semantic tags, ARIA attributes (`aria-hidden`, `aria-expanded`), outline focuses, and full keyboard control support (`Tab`, `Escape`).

---

## 📂 Project Assets & Placeholder Architecture

All files are structured for ease of maintenance. You can find preloader graphics and dummy vectors under the following paths:

1. **Profile Picture**:
   - Path: `assets/images/profile-placeholder.svg`
   - *How to replace*: Overwrite this file with your photo (`jpg` or `png`) and update line 118 in [index.html](file:///C:/Users/User/.gemini/antigravity/scratch/abubakar-portfolio/index.html) (e.g. `src="assets/images/my-avatar.jpg"`).
   
2. **Project Card Screenshots**:
   - BuildBid: `assets/images/project-buildbid.svg`
   - Redrum Game: `assets/images/project-redrum.svg`
   - Medicine Website: `assets/images/project-medicine.svg`
   - Mobile OOP CLI: `assets/images/project-mobile.svg`
   - *How to replace*: Swap out these vector mocks with actual screenshots of your work.

3. **Academic Qualifications & Credentials**:
   - Path: `assets/images/certificate-placeholder.svg`
   - *How to replace*: Insert images of your certificates/degrees (`jpg` or `pdf` converted to image) and rename accordingly.

4. **Curriculum Vitae (Resume)**:
   - Path: `assets/images/resume-placeholder.pdf`
   - *How to replace*: Overwrite this file with your compiled PDF resume under the name `resume-placeholder.pdf` or update links referencing it in `index.html`.

---

## 🛠️ Customization & Local Development

### 1. View / Serve the Application locally
Because some browsers limit file reads (CORS) when loading local SVG images or fonts directly via double-clicking `index.html`, we recommend running a simple local development server.

If you have **Python** installed, open a command prompt inside the directory and run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

If you have **Node.js** installed, you can use:
```bash
npx -y live-server
```

### 2. Customizing Typography or Accent Gradients
All style properties are declared at the top of [style.css](file:///C:/Users/User/.gemini/antigravity/scratch/abubakar-portfolio/style.css). You can quickly change the theme colors by editing:
```css
:root {
  --primary: #6366f1; /* Your favorite color */
  --secondary: #3b82f6;
  --accent: #8b5cf6;
  --gradient-primary: linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #8b5cf6 100%);
}
```

### 3. Adding More Projects
To add a new project, copy one of the `.project-card` blocks inside the `#projects-grid` element in [index.html](file:///C:/Users/User/.gemini/antigravity/scratch/abubakar-portfolio/index.html). Ensure you configure the attributes:
- `data-category`: Category tag (`web`, `desktop`, or `game`).
- `data-name`: Title string for search index match.
- `data-tech`: String of technology tags (e.g. `laravel mysql bootstrap`) so users can search by keywords.
