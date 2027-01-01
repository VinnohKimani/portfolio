# Vincent Kimani — Developer Portfolio

Personal portfolio website for **Vincent Macharia Kimani**, a Software Engineer based in Thika, Kiambu. Built with React, Vite, and Tailwind CSS to showcase background, education, technical skills, featured projects, and contact information.

## Features

- **Hero Section** — Introduction, quick links to GitHub, CV (`public/VincentKimani_CV.pdf`), and contact details.
- **About & Education** — Overview of background and academic history.
- **Skills** — Grid of core technologies including JavaScript, React, Python, Flask, HTML, CSS, Tailwind CSS, C, and Git.
- **Projects** — Showcase of featured work with live demo and repository links:
  - **Mash Collection Payment Platform** — Retail M-Pesa STK push payment and transaction tracking app ([Live](https://mashcollectionmpesapayment.netlify.app/) · [Repo](https://github.com/VinnohKimani/mpesaApi-frontend-))
  - **Task Lister** — Mobile-friendly task management app built with React, Flask, and Tailwind CSS ([Live](https://tasklistar.netlify.app/) · [Repo](https://github.com/VinnohKimani/taskListerFrontend))
  - **Glow Archive** — Skincare and beauty information platform built with HTML and CSS ([Live](https://glow-archive.vercel.app/) · [Repo](https://github.com/VinnohKimani/glowArchive))
- **Contact & Footer** — Direct links for Email, GitHub, LinkedIn, Phone, Reddit, and Location.

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [Vite 7](https://vite.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`, `tw-animate-css`)
- **UI & Icons:** [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/), [FontAwesome](https://fontawesome.com/)
- **Routing:** [React Router DOM 7](https://reactrouter.com/)
- **Linting:** ESLint 9

## Project Structure

```text
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/                 # Static assets, project screenshots, and CV PDF
└── src/
    ├── main.jsx            # App entry point rendering all sections
    ├── index.css           # Global styles and Tailwind setup
    ├── Nav.jsx             # Navigation wrapper
    ├── Home.jsx            # Home wrapper
    ├── About.jsx           # About wrapper
    ├── Education.jsx       # Education wrapper
    ├── Skills.jsx          # Skills wrapper
    ├── Projects.jsx        # Projects wrapper
    ├── Contact.jsx         # Contact wrapper
    ├── Footer.jsx          # Footer wrapper
    ├── lib/utils.js        # Utility helpers
    └── components/         # Section components and UI primitives
        ├── nav-bar.jsx
        ├── HeroSection.jsx
        ├── AboutSection.jsx
        ├── EducationSection.jsx
        ├── SkillsSection.jsx
        ├── ProjectsSection.jsx
        ├── ContactSection.jsx
        ├── FooterSection.jsx
        ├── SketchbookShell.jsx
        └── ui/
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
git clone https://github.com/VinnohKimani/vinnohKimani-portfolio.git
cd vinnohKimani-portfolio
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
