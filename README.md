# Juana Chies — Portfolio

Personal portfolio of a Software Developer with a background in Artificial Intelligence, showcasing selected projects, technical experience, and interests across software engineering, machine learning, and applied AI.

**[Visit the live portfolio →](https://juanachies.github.io)**

<!-- Replace with an actual screenshot once the website is deployed -->
<!-- ![Portfolio preview](public/assets/portfolio-preview.png) -->

## About

This portfolio brings together my work and professional background in software development and artificial intelligence.

My technical interests include software engineering, machine learning, computer vision, data engineering, and building practical AI-powered applications.

The website is also an opportunity to explore frontend engineering, visual design, accessibility, and interactive web experiences.

## Built with

- React
- TypeScript
- Vite
- Custom CSS and CSS variables
- GSAP and ScrollTrigger (where implemented)
- Canvas 2D for the living systems visual

## Features

- Responsive interface
- Project showcases and case-study views
- Expertise, about, background, and contact sections
- Interactive visual elements
- Accessible navigation and semantic structure
- GitHub Pages production build
- Static-first architecture

## Getting started

### Prerequisites

- Node.js 22.18.0 or newer
- npm

### Installation

```bash
git clone https://github.com/juanachies/juanachies.github.io.git
cd juanachies.github.io
npm ci
```

### Environment configuration

Create a local environment file:

```bash
cp .env.example .env.local
```

Configure the public contact variables as needed.

**Important:** Vite embeds `VITE_*` variables into the client-side bundle. Never use them for API keys, passwords, tokens, or private credentials. Any contact information included in the production build is publicly accessible.

### Development

```bash
npm run dev
```

### Validation

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Project structure

```text
src/
├── app/                  # Application composition
├── components/           # Reserved for shared components
├── config/               # Public configuration
├── data/                 # Portfolio content
├── features/
│   ├── home/             # Homepage sections
│   └── projects/         # Project showcases
├── graphics/
│   ├── components/       # Reserved for reusable graphics
│   └── scenes/           # Composed visual scenes
├── layout/               # Page layout
├── lib/animations/       # Animation utilities
├── styles/               # Global styles and design tokens
├── types/                # Shared TypeScript types
├── ui/                   # UI primitives
└── utils/                # Reserved for utility functions

public/
└── assets/               # Static assets

tests/                    # Reserved for future tests
```

## Deployment

The portfolio is prepared for **GitHub Pages**.

The repository uses GitHub Actions to automate deployment whenever changes are pushed to `main`.

### GitHub Pages configuration

1. Open repository **Settings → Pages**.
2. Set the publishing source to **GitHub Actions**.
3. Push changes to `main` to trigger deployment.

The workflow is defined in `.github/workflows/deploy.yml` and performs dependency installation, linting, production building, artifact upload, and deployment.

The intended site URL is:

**https://juanachies.github.io**

## Contact

- **LinkedIn:** [juana-chies-doumecq](https://www.linkedin.com/in/juana-chies-doumecq/)
- **GitHub:** [juanachies](https://github.com/juanachies)
- **Email:** [juanachies99@gmail.com](mailto:juanachies99@gmail.com)

## License

All rights reserved unless otherwise specified. Please contact me before reusing substantial portions of this portfolio's design or source code.
