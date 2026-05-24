# SOHEL · Ultra-Premium Futuristic Developer Portfolio

**Shaik Mohammad Sohel** — Full Stack Developer Portfolio  
Cosmic cyberpunk theme · React Three Fiber · GSAP · Framer Motion

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start dev server

```bash
npm run dev
```

Open http://localhost:5173

### 3. Build for production

```bash
npm run build
npm run preview
```

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Scene.jsx          # Full 3D WebGL background (React Three Fiber)
│   │   ├── Navbar.jsx         # Floating futuristic navbar
│   │   ├── Cursor.jsx         # Custom neon cursor + trail
│   │   ├── LoadingScreen.jsx  # Cinematic loading screen
│   │   └── SectionTitle.jsx   # Reusable holographic section header
│   ├── sections/
│   │   ├── Hero.jsx           # Hero with typing animation
│   │   ├── About.jsx          # Profile + info cards
│   │   ├── Skills.jsx         # Tech stack with progress bars
│   │   ├── Projects.jsx       # Holographic project cards
│   │   ├── Experience.jsx     # Timeline + certs + education
│   │   └── Contact.jsx        # Form + social links
│   ├── App.jsx                # Main app + section tracking
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles + utilities
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#050816` |
| Cyan Neon | `#00ffff` |
| Purple Cosmic | `#a855f7` |
| Pink Nebula | `#ec4899` |
| Font Display | Orbitron (Google Fonts) |
| Font Body | Rajdhani |
| Font Mono | Share Tech Mono |

---

## ⚡ Features

- **3D Scene** — Animated galaxy cylinder, particle field, nebula clouds, holographic rings, floating asteroids, energy streams, bloom post-processing
- **Cinematic Scroll** — Camera moves through the scene as you scroll
- **Typed Roles** — Typewriter animation cycling through job titles
- **Skill Bars** — Animated progress bars with glow effects
- **Project Cards** — Holographic glassmorphism with hover effects
- **Timeline** — Internship experience with neon timeline
- **Contact Form** — Opens email client with pre-filled content
- **Custom Cursor** — Neon ring cursor with trailing dot
- **Loading Screen** — Cinematic 3D spinning rings loader
- **Responsive** — Works on mobile, tablet, desktop

---

## 🛠 Tech Stack

- React 18 + Vite
- React Three Fiber + Drei + Three.js
- @react-three/postprocessing (Bloom, ChromaticAberration)
- Framer Motion (page/section animations)
- GSAP (scroll-driven effects)
- Tailwind CSS v3
- react-icons

---

## 🌐 Deploy

### Vercel (Recommended)
```bash
npm run build
# drag dist/ to vercel.com/new
```

### Netlify
```bash
npm run build
# drag dist/ to netlify.com/drop
```

---

## 📧 Contact
smssohel.777@gmail.com  
github.com/RandomxGuyx
