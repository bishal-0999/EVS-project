# 🌿 EcoGen AI – Generative AI for Environmental Awareness Content Creation

> **Academic Mini Project** | Department of Computer Science & Engineering / Environmental Studies (EVS)  
> Aligned with UN Sustainable Development Goals: **SDG 13 (Climate Action)**, **SDG 14 (Life Below Water)**, **SDG 15 (Life on Land)**, **SDG 12**, and **SDG 7**.

---

## 📌 Project Overview
**EcoGen AI** is an intelligent web application engineered to solve the climate communication barrier. It automates the creation of high-impact environmental awareness campaigns, viral social media posts, WYSIWYG awareness posters, educational fact sheets, and catchphrases using Google Gemini Generative AI and client-side high-DPI canvas rendering.

---

## 🚀 Key Features & Pages

1. **Home / Dashboard (`/`)**:
   - Environmental impact tracking statistics
   - 1-Click interactive instant slogan crafter widget
   - Priority environmental challenges (Oceans, Rainforests, Solar, Fast Fashion, E-Waste)
   - Recent campaigns and poster preview showcase

2. **AI Content Generator**:
   - Multi-format generation: Social Posts (IG/X/LinkedIn), Slogans, Factsheets, Quizzes, Articles
   - Target Audience & Multilingual support (English, Hindi, Kannada, Telugu, Tamil, Assamese)
   - Tone, Audience, Length customization
   - Copy to clipboard, local history storage, and 1-click conversion to visual posters

3. **WYSIWYG Poster Studio**:
   - Live visual poster customizer (Square 1:1, Story 9:16, Banner 16:9)
   - Nature theme color gradients (Emerald Canopy, Deep Abyss, Solar Horizon, etc.)
   - Pre-designed environmental campaign presets
   - Direct high-resolution lossless **PNG/JPEG export** via DOM rasterization

4. **Generated Campaign Archive (History)**:
   - Filter by content type & full-text keyword search
   - Preview modal with full poster rendering and markdown formatting
   - JSON export and local persistence via LocalStorage engine

5. **About Mini Project**:
   - Problem statement & academic motivation
   - Interactive system architecture & pipeline flow diagram
   - UN Sustainable Development Goals (SDG) mapping matrix
   - Complete technology stack specifications

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React Icons
- **Poster Rendering**: `html-to-image` / Canvas High-DPI DOM rasterizer
- **Backend**: Node.js & Express REST API
- **AI Integration**: Google Gemini API (`@google/generative-ai` & `@google/genai`)
- **Security**: Environment variables in `backend/.env` (excluded via `.gitignore`)

---

## ⚙️ Configuration (Google Gemini API)

1. Open `backend/.env` (or copy from `backend/.env.example`):
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   PORT=5000
   ```
2. Get your free Gemini API key from [Google AI Studio](https://aistudio.google.com/).

---

## 💻 Running the Application Locally

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Frontend and Backend Concurrently
```bash
npm run dev:all
```

Or run them individually in separate terminals:
- **Backend**: `npm run server` (runs on `http://localhost:5000`)
- **Frontend**: `npm run dev` (runs on `http://localhost:5173`)

Open your browser at:
```
http://localhost:5173
```

---

## 📡 Backend API Endpoints

- `POST /api/generate-content` - Generates structured environmental awareness content using Google Gemini AI
  - Body: `{ topic, audience, language, contentType, tone }`
- `GET /api/health` - Backend server status & Gemini configuration check
