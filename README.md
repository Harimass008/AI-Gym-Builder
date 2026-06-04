# 🏋️ IronMind AI — Elite Gym Builder

A full-featured AI-powered gym application built with React + Vite.

## Features

- **Dashboard** — Daily stats, today's workout, strength sparklines
- **Workout Plans** — 3 science-backed programs (Hypertrophy, Fat Loss, Strength)
- **Exercise Vault** — 21 exercises with filters by muscle, equipment, level
- **Nutrition Plans** — Lean Bulk & Shred meal-by-meal blueprints with macro breakdown
- **Supplements** — Evidence-based stack recommendations
- **Progress Tracker** — Charts for strength gains & bodyweight over 8 weeks
- **Weekly Planner** — Drag-and-drop style workout scheduler
- **AI Coach** — GPT-4o powered fitness chatbot (requires OpenAI API key)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your OpenAI API Key

Open `src/hooks/useAIChat.js` and replace:
```js
const OPENAI_API_KEY = 'sk-YOUR_OPENAI_API_KEY_HERE';
```
with your actual key from https://platform.openai.com/api-keys

> Without a key, the app runs in **Demo Mode** with a fallback response.

### 3. Run the app

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
```

## Tech Stack

- **React 18** + **React Router 6**
- **Vite** (build tool)
- **Tailwind CSS** (utility styling)
- **Recharts** (progress charts)
- **Lucide React** (icons)
- **OpenAI GPT-4o** (AI coaching)

## Design

Dark industrial aesthetic with neon lime accents. Fonts: Bebas Neue (display), DM Sans (body), Space Mono (data).

## Folder Structure

```
src/
├── components/
│   └── Sidebar.jsx         # Navigation sidebar
├── data/
│   └── gymData.js          # All hardcoded exercise & diet data
├── hooks/
│   └── useAIChat.js        # OpenAI API integration
├── pages/
│   ├── Dashboard.jsx
│   ├── Workouts.jsx
│   ├── Exercises.jsx
│   ├── Nutrition.jsx
│   ├── Supplements.jsx
│   ├── Progress.jsx
│   ├── Planner.jsx
│   └── AICoach.jsx
├── App.jsx
├── main.jsx
└── index.css
```
