# Sujith M — Developer & AI/ML Portfolio

An interactive, recruiter-focused 3D developer portfolio for **Sujith M** (B.Tech Artificial Intelligence & Data Science), built with **React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Three.js**.

## Highlights

- **Real-Time WebGL 3D Scene** — Scroll-aware Three.js wireframe icosahedron, crystalline core, orbital rings, particle field, and perspective grid floor with cyan → indigo → teal lighting transitions (`src/components/WebGLScene.tsx`).
- **Lazy-Loaded 3D Bundle** — Three.js is code-split via `React.lazy` and `Suspense` so the core app loads fast.
- **Interactive 3D-Tilt Portrait Card** — Spring-physics perspective tilt, cursor-tracking glare, and live availability badge (`src/components/TiltProfileCard.tsx`).
- **Interactive Featured Projects** —
  - **NeuroVision AI** — Clickable 4-stage pipeline switcher (`MRI Input` → `Classify` → `U-Net` → `Grad-CAM`) with key metrics (`96.31%` accuracy, `0.8213` Dice, `0.7315` IoU).
  - **CampusBite** — Filterable workflow cards (`All` / `Implemented` / `Planned`) clearly distinguishing shipped features from roadmap items.
  - Live GitHub repo metadata (language, stars, last updated) with silent offline fallback (`src/hooks/useGithubStats.ts`).
- **Tool Logos in Core Stack** — Official Devicon logos for Python, Java, C, PyTorch, OpenCV, HTML, CSS, JavaScript, Streamlit, MySQL, PostgreSQL, Git, GitHub, and VS Code, plus clean vector icons for AI/ML concepts and automatic offline fallbacks (`src/sections/SkillsSection.tsx`).
- **Command Palette (`Ctrl + K` / `⌘ + K`)** — Keyboard-friendly quick jump to sections, resume actions, email copy, and GitHub/LinkedIn links (`src/components/CommandPalette.tsx`).
- **In-Page Resume Preview & Download** — Modal PDF previewer plus direct download for `Sujith_M_Resume.pdf` (`src/components/ResumeModal.tsx`).
- **Scroll-Aware Right-Side HUD Index** — Section indicator (`00`–`07`) driven by `IntersectionObserver` with hover labels (`src/components/SideHUD.tsx`).
- **Accessibility & Motion Discipline** — Semantic HTML, responsive desktop/tablet/mobile layouts, and `prefers-reduced-motion` support.

## Section Order

1. **Hero** — Name, role, intro, CTAs (`View Projects`, `Download Resume`, `Preview`), GitHub/LinkedIn links, key stats, and 3D-tilt portrait card.
2. **01 · Featured Projects** — NeuroVision AI and CampusBite.
3. **02 · Technical Skills** — Programming, AI/ML, Development, Database, and Tools with logos.
4. **03 · Internship Experience** — CodSoft (Machine Learning Intern) and Mechnido (Web Development Intern).
5. **04 · Education** — B.Tech AI & Data Science (CGPA `7.95`), HSC (`81%`), SSLC (`80%`).
6. **05 · Certifications & Achievements** — NPTEL (HCI `98%`, Industry 4.0 `78%`), Coursera IBM, Simplilearn, Deloitte, Tata Forage, and EduPyramids (PostgreSQL `95%`, R `95%`).
7. **06 · About Me** — Summary, career objective, and areas of interest.
8. **07 · Contact** — One-click copy email, GitHub, LinkedIn, and accessible `mailto` message form.

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS 3, Plus Jakarta Sans, Inter, JetBrains Mono
- **3D & Motion:** Three.js, Framer Motion
- **Icons:** Lucide React, Devicon SVGs
- **Deployment:** Vercel (`vercel.json` included)

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── profile.jpg
│   └── Sujith_M_Resume.pdf
├── src/
│   ├── components/
│   │   ├── CommandPalette.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── SideHUD.tsx
│   │   ├── SpotlightCard.tsx
│   │   ├── TiltProfileCard.tsx
│   │   └── WebGLScene.tsx
│   ├── data/
│   │   └── portfolio.ts        # Edit all personal info, links, projects & skills here
│   ├── hooks/
│   │   └── useGithubStats.ts
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vercel.json
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## Customization

All content is centralized in `src/data/portfolio.ts`:

- Update name, links, email, and hero metrics in `PROFILE`.
- Add/edit projects and toggle `implemented` vs. `planned` feature statuses in `PROJECTS`.
- Update skills, internships, education, certifications, and bio in their respective exports.
- Replace `public/profile.jpg` or `public/Sujith_M_Resume.pdf` to swap assets without changing code.

## Deployment

### GitHub Pages (Included Workflow)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml` and automatically handles both user sites (`https://sujith-mg.github.io/`) and project sites (`https://sujith-mg.github.io/<repo-name>/`).

1. Create a GitHub repository and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/sujith-mg/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open your repository → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow will build and publish your site automatically on every push to `main`.

### Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy. `vercel.json` is already configured for SPA routing and resume PDF download headers.

## Contact

- **Email:** [sujith7134@gmail.com](mailto:sujith7134@gmail.com)
- **GitHub:** [github.com/sujith-mg](https://github.com/sujith-mg)
- **LinkedIn:** [linkedin.com/in/sujithads](https://www.linkedin.com/in/sujithads/)
