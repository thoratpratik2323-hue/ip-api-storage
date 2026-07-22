<div align="center">

# 🌌 IP API Storage (v2.5)

### *Futuristic Dynamic Public API Aggregator & Directory Engine*

[![Portfolio](https://img.shields.io/badge/Portfolio-pratik--pt1908.netlify.app-cyan.svg)](https://pratik-pt1908.netlify.app)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-cyan.svg)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.0-purple.svg)](https://vitejs.dev)
[![CSS](https://img.shields.io/badge/CSS-Vanilla-orange.svg)](#)

---

### 🌐 Live Web App: [ip-api-storage.netlify.app](https://ip-api-storage.netlify.app/) | 💼 Developer Portfolio: [pratik-pt1908.netlify.app](https://pratik-pt1908.netlify.app)

</div>

---

## 🚀 Overview

**IP API Storage** is a futuristic, interactive developer directory that dynamically fetches, parses, and aggregates thousands of public REST APIs in real-time. 

Built with a **Cyberpunk HUD dashboard aesthetic** featuring grid-based perspective animations, Orbitron telemetry, and fast category-filtering, it acts as a central repository for developers looking to discover and integrate open APIs for their next hackathon or production build.

---

## ⚡ Key Features

- 🔄 **Dynamic Live Parsing**: Pulls the master open-source dataset from Github at runtime, parsing raw markdown tables into an interactive card grid.
- 🎨 **Perspective Grid Background**: Responsive CSS grid matrix rotation matching retro-futuristic HUD displays.
- 🔍 **Real-Time Query Search**: Sub-millisecond text search matching API titles, auth types, descriptions, and protocols.
- 🛡️ **Security Telemetry**: Identifies HTTPS support, authentication types (OAuth, apiKey, token), and pricing categories (Free vs Freemium vs Paid).
- 🏷️ **Instant Category Navigation**: Filter dynamically through hundreds of API categories (Nexus Core, Development, Database, AI, etc.) with 1-click.

---

## 🛠️ Tech Stack & Architecture

```
                  ┌──────────────────────────────┐
                  │    Dynamic GitHub README.md  │
                  └──────────────┬───────────────┘
                                 │
                                 ▼ (Fetch & Parse splits)
                  ┌──────────────────────────────┐
                  │    React 18 State Manager    │
                  └──────────────┬───────────────┘
                                 │
         ┌───────────────────────┴───────────────────────┐
         ▼                                               ▼
  ┌──────────────┐                                ┌──────────────┐
  │ Search Query │                                │  Category    │
  │  Filter Memo │                                │  Navigation  │
  └──────────────┘                                └──────────────┘
```

- **Frontend Core**: React 18 & Vite
- **Icon Suite**: Lucide React
- **Styling System**: Custom Vanilla CSS with hardware-accelerated grid perspective animations and custom property tokens (`index.css`).

---

## 💻 Quick Start & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/thoratpratik2323-hue/ip-api-storage.git
cd ip-api-storage
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser!

---

## 👨‍💻 Creator & Author

**IP API Storage** is created, built, and maintained by **Pratik Thorat**.

- 💼 **LinkedIn**: [linkedin.com/in/pratikpt1908](https://www.linkedin.com/in/pratikpt1908/)
- 🌐 **Portfolio**: [pratik-pt1908.netlify.app](https://pratik-pt1908.netlify.app)
- 🐙 **GitHub**: [github.com/thoratpratik2323-hue](https://github.com/thoratpratik2323-hue)

---

## 📜 License

Distributed under the **MIT License**. Free for personal and commercial development.
