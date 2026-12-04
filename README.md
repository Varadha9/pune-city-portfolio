# 🌴 Pune City Portfolio — Varad Mandhare

A cinematic developer portfolio inspired by the presentation of Rockstar Games’ **Grand Theft Auto VI**. Explore Varad Mandhare’s backend, mobile, and edge AI projects through a scroll-driven Pune City opening, interactive mission dossiers, and an FM player.

---

## 🚀 Quick Start

Requires Node.js 20.19+ on the Node 20 line or Node.js 22.12+.

```bash
git clone https://github.com/Varadha9/pune-city-portfolio.git
cd pune-city-portfolio
npm ci
npm run dev
```

Open `http://localhost:5173/`. Run `npm run build` to generate the static site in `dist/` and `npm run preview` to preview that build locally. Run `npm run lint` to check the source.

---

## 🎮 Key Features & GTA VI Mechanics

### 1. 🎬 Cinematic opening

- Press any key or tap the start button to enter at the top of the hero. **Explore Projects** jumps directly to Mission Dossiers.
- In supported browsers, scrolling holds the illustrated Pune City scene in place while the artwork and title move independently. Section titles and cards reveal as they enter the viewport.
- Reduced-motion preferences disable the scroll-driven effects. The hero shows availability and Pune local time.
- Type `TURBO` or `SPEED` to double the hero artwork’s zoom animation speed.

### 2. ⭐ 5-Star Wanted Level
- Interactive wanted stars in the top header.
- Clicking stars triggers dual-tone police sirens and flashing emergency beacon lighting.

### 3. 📻 Pune City FM
- Use the header radio menu to stream Akashvani Pune 101 FM or a third-party RED FM feed. The RED FM feed’s Pune programming is unverified.
- Radio Mirchi 98.3 FM uses a third-party web feed identified as Delhi. Radio City 91.1 FM links to Radio City Studio for JioTV listening options.

### 4. 🎯 Interactive Ammu-Nation Weapon Wheel
- Radial weapon selector inspired directly by GTA V & GTA VI.
- Switch between 4 technical loadouts:
  - **Heavy Artillery**: Spring Boot, Java 25, Kafka, Redis GEO, PostgreSQL, Distributed Systems
  - **Rapid Fire & Assault**: Android (Kotlin/Java), iOS (Swift), React, Jetpack Compose, Tailwind
  - **Tactical Gear**: Docker, Jenkins, Linux, GitHub Actions, Selenium Automation
  - **Special Tech & Cybernetics**: Python, PyTorch, NVIDIA Jetson Nano/Orin, CUDA, Computer Vision

### 5. 💼 Heists & Missions (Portfolio Projects)
- **RideX**: High-throughput distributed microservices cab booking platform (Java 25, Spring Boot 3.5, Kafka, Redis GEO).
- **CyberScope AI**: Real-time WiFi network security monitor & penetration suite (Kali Linux, WebSockets, 20+ Security Tools).
- **VisionEO**: Multimodal edge AI for ISRO satellite earth observation (INNOVENT-27 Hackathon Winner, PyTorch, Jetson).
- **Stockify**: Offline-first mobile retail inventory & barcode scanner app (Android, Room DB, ZXing).
- **Enterprise Multi-Tenant SaaS**: Cloud-scale isolated multi-tenant architecture.
- **Selenium CI/CD QA Pipeline**: Automated regression and continuous delivery testing suite.
- Select a project to open its animated debrief and hear the mission fanfare.

### 6. 📱 iFruit / Burner Phone Contact Terminal
- Realistic smartphone modal with dynamic notch, 5G status, battery, and quick-launch apps.
- Direct contact links for GitHub, LinkedIn, and email.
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
- **LinkedIn**: [Varad Mandhare](https://www.linkedin.com/in/varad-mandhare-851893291/)
- **Email**: varadmandhare924@gmail.com
