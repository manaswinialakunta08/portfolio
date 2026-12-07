# Manaswini — Lavender & Rose 3D Data Science Portfolio

A responsive, interactive 3D personal portfolio built with React, Vite, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, and Lucide React.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── project-genfinder-lavender.jpg
│       ├── project-industrial-lavender.jpg
│       └── project-mindwell-lavender.jpg
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── BrandIcons.jsx
│   │   │   ├── CanvasErrorBoundary.jsx
│   │   │   ├── CursorGlow.jsx
│   │   │   └── SectionHeader.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── sections/
│   │   │   ├── AboutSection.jsx
│   │   │   ├── CertificationsSection.jsx
│   │   │   ├── ContactSection.jsx
│   │   │   ├── EducationSection.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ProjectModal.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   └── SkillsSection.jsx
│   │   └── three/
│   │       ├── DataLatticeScene.jsx
│   │       └── HeroNeuralScene.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── utils/
│   │   └── webgl.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```
