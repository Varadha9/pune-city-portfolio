# 🌴 Pune City Portfolio — Varad Mandhare

A cinematic developer portfolio inspired by the presentation of Rockstar Games’ **Grand Theft Auto VI**. Explore Varad Mandhare’s backend, DevOps, test automation, and mobile projects through a scroll-driven Pune City opening, interactive mission dossiers, and an FM player.

[Live portfolio](https://varadmandhareportfolio.vercel.app/) · [Project archive](https://varadmandhareportfolio.vercel.app/projects/) · [Résumé PDF](https://varadmandhareportfolio.vercel.app/varad-mandhare-resume.pdf)

---

## 🚀 Quick Start

Requires Node.js 20.19+ on the Node 20 line or Node.js 22.12+.

```bash
git clone https://github.com/Varadha9/pune-city-portfolio.git
cd pune-city-portfolio
npm ci
npm run dev
```

Open `http://localhost:5173/` for the portfolio or `http://localhost:5173/projects/` for the project archive. Run `npm run build` to generate both pages in `dist/` and `npm run preview` to preview that build locally. Run `npm run lint` to check the source.

## Deployment

The Vercel project `varadmandhareportfolio` tracks this repository. Pushes to `main` trigger production deployments, and pushes to other branches create previews.

[Vercel configuration](vercel.json) uses the Vite preset, runs `npm run build`, and publishes `dist/`. The production environment uses `PORTFOLIO_SITE_URL=https://varadmandhareportfolio.vercel.app` to generate the sitemap, canonical URLs, and social preview URLs.


---

## 🎮 Key Features & GTA VI Mechanics

### 1. 🎬 Cinematic opening

- Press any key or tap the start button to enter at the top of the home hero. **Explore Projects** opens Mission Dossiers on the separate project page.
- In supported browsers, scrolling holds the illustrated Pune City scene in place while the artwork and title move independently. Section titles and cards reveal as they enter the viewport.
- Navigation between the portfolio and Projects uses a short letterbox cut in browsers with cross-document view transitions. Mission details open in stages, the Arsenal snaps to the selected loadout, and the profile portrait has a scroll-driven scan.
- Reduced-motion preferences disable the scroll-driven effects. The hero shows availability and Pune local time.
- Type `TURBO` or `SPEED` to double the hero artwork’s zoom animation speed.

### 2. ⭐ 5-Star Wanted Level
- Interactive wanted stars in the top header.
- Clicking stars triggers dual-tone police sirens and flashing emergency beacon lighting.

### 3. 📻 Pune City FM
- The clapperboard in the header enables optional **Cinematic Audio**, including synthesized city ambience, menu sounds, and transition cues. Its preference is stored locally and is independent of the FM controls.
- Use the header radio menu to stream Akashvani Pune 101 FM or a third-party RED FM feed. The RED FM feed’s Pune programming is unverified.
- Radio Mirchi 98.3 FM uses a third-party web feed identified as Delhi. Radio City 91.1 FM links to Radio City Studio for JioTV listening options.

### 4. 🎯 Interactive Ammu-Nation Weapon Wheel
- Radial weapon selector inspired directly by GTA V & GTA VI.
- Switch between 4 technical loadouts:
  - **Heavy Artillery**: Spring Boot, Java 25, Kafka, Redis GEO, PostgreSQL, Distributed Systems
  - **Rapid Fire & Assault**: Android (Kotlin/Java), iOS (Swift), React, Jetpack Compose, Tailwind
  - **Tactical Gear**: Docker, Jenkins, Linux, GitHub Actions, Selenium Automation
  - **Special Tech & Cybernetics**: Python, PyTorch, NVIDIA Jetson Nano/Orin, CUDA, Computer Vision

### 5. 💼 Mission Dossiers (Portfolio Projects)

- **ELEVARE** includes an interactive walkthrough of its React, Express, FastAPI, and MongoDB architecture.
- **BookSphere** applies data structures and algorithms to online shopping and delivery routing. Its project dossier links to the live Vercel demo.
- **Stockify**, **Selenium CI/CD Automation Framework**, and **Travel Agency Management System** round out the résumé projects.
- Additional projects cover distributed systems, cybersecurity, edge AI, and multi-tenant infrastructure.
- Mission Dossiers brings the featured work and public GitHub projects into one collection on the **All Projects** page. Browse it by category or language, search by name or technology, and open source code and available demos. GitHub supplies star counts and push dates, plus the latest default-branch commit date when a dossier opens. The fallback catalog in `src/data/githubProjects.json` keeps the archive browsable when GitHub is unavailable.

- **RideX**: High-throughput distributed microservices cab booking platform (Java 25, Spring Boot 3.5, Kafka, Redis GEO).
- **CyberScope AI**: Real-time WiFi network security monitor & penetration suite (Kali Linux, WebSockets, 20+ Security Tools).
- **VisionEO**: Multimodal edge AI for ISRO satellite earth observation (INNOVENT-27 Hackathon Winner, PyTorch, Jetson).
- **Enterprise Multi-Tenant SaaS (HEIST-04)** isolates tenants in separate PostgreSQL schemas.
- **CampusTrack**, **AR GemHunter**, and **BrewBox** cover attendance planning, mobile augmented reality, and specialty coffee and tea shopping.
- Select a project to open its animated debrief and hear the mission fanfare.

### 6. 📱 iFruit / Burner Phone Contact Terminal
- Smartphone modal with a live Pune clock shared with the hero and quick-launch contact links.
- Direct contact links for GitHub, LinkedIn, and email, plus a downloadable résumé.
- Contact form that opens a prefilled draft in the visitor’s email app.

### 7. 🕵️ Secret Cheat Code Console
- Press the terminal icon or type cheat codes anywhere on your keyboard:
  - `TURBO` or `SPEED`: Toggle double-speed hero camera motion.
  - `STARS` or `POLICE`: Deploy 5-star wanted level with sirens.
  - `CONFETTI`, `BIGBANG`, or `PARTY`: Trigger celebratory particle confetti.
  - `GODMODE`: Show the maximum uptime message.
  - `VARAD`: Developer signature easter egg.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite 8
- **Styling and motion**: Tailwind CSS 3.4 and CSS scroll-driven animations
- **Audio**: HLS.js for live streaming and the Web Audio API for sound effects
- **Icons**: Lucide Icons + custom SVG brand icons
- **Effects**: canvas-confetti, custom CRT scanlines, CRT vignette

---

## 👤 Author

**Varad Mandhare**
- **GitHub**: [@Varadha9](https://github.com/Varadha9)
- **LinkedIn**: [Varad Mandhare](https://linkedin.com/in/varad-mandhare)
- **Email**: varadmandhare924@gmail.com
