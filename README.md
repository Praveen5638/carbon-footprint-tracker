# EcoLens AI – Intelligent Carbon Footprint Awareness & Sustainability Platform

EcoLens AI is a modern, responsive, premium web platform designed to help users measure, understand, visualize, predict, and reduce their carbon footprint. Utilizing advanced artificial intelligence, image recognition, document auditing, and interactive gamification, EcoLens AI turns sustainability into a numbers-driven habit.

## 🚀 Key Features

1. **Smart Carbon Calculator**: Measure footprint metrics across transport modes, electric power, food habits, and water utilities.
2. **AI Sustainability Advisor**: Receive category-specific, Gemini-analyzed lifestyle suggestions.
3. **Gemini Vision Photo Auditor**: Scan public areas, traffic, or garbage to evaluate environmental hazard risks.
4. **Utility Bill Analyzer**: Scan electricity bills and PDF invoices to extract kWh values and CO₂ emissions.
5. **Travel Carbon Predictor**: Plan routes and compare emissions between Flights, Cars, Buses, and Trains.
6. **Eco Score Engine**: View categorized impact grades and progress meters (weights: Transport 30%, Energy 30%, Food 20%, Water 10%, Shopping 10%).
7. **Interactive Dashboards**: Real-time trend visualizers powered by Chart.js.
8. **Weekly AI Action Plan**: Follow a custom, gamified 7-day checklist to earn XP points.
9. **Challenges & Badges**: Complete tasks like "No Plastic Day" and "Green Commute" to earn levels and badge rewards.
10. **Community Leaderboard**: Compete with friends on carbon scores and XP achievements.
11. **Carbon Offset Engine**: Calculate tree-plantation quotas (22kg CO₂ absorption rate) to reach Net Zero.
12. **Nearby Green Initiatives**: Locate recycling depots, NGO campaigns, and cleanups synced on a live Google Map.
13. **Progress Analytics**: Log and track monthly carbon history changes.
14. **Predictive Carbon Forecasting**: Review AI-modeled 3, 6, and 12-month projections comparing current vs eco habits.
15. **AI Chatbot widget**: Floating assistant for prompt answers to environmental questions.

---

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, Framer Motion
- **Database / Auth**: Firebase SDK (Auth, Firestore DB, Firebase Rules)
- **AI Engines**: Google Gemini 2.5 Flash, Gemini Vision
- **Charts / Maps**: Chart.js, react-chartjs-2, Google Maps Embed API

---

## 📁 Folder Structure

```
/
├── public/                 # Static assets (badges, logos)
├── src/
│   ├── app/                # Next.js pages & API routes
│   │   ├── (dashboard)/    # Layout-protected route group
│   │   │   ├── dashboard/  # Analytics & metrics dashboard
│   │   │   ├── calculator/ # Smart carbon footprint form
│   │   │   ├── advisor/    # AI advisor and weekly checklist
│   │   │   ├── analyzer/   # Vision photo & bill audit uploads
│   │   │   ├── travel/     # Travel mode comparator
│   │   │   ├── gamification/# Challenges & community ranks
│   │   │   ├── offset/     # Trees offset & projections
│   │   │   └── initiatives/# Nearby initiatives Map view
│   │   ├── api/            # Serverless handlers
│   │   │   ├── chat/       # Gemini chat advisor
│   │   │   ├── analyze/    # Gemini Vision auditor
│   │   │   ├── recommend/  # Gemini recommendations analyzer
│   │   │   └── forecast/   # Projections forecast models
│   │   ├── login/          # Auth Sign In
│   │   ├── register/       # Auth Sign Up
│   │   ├── layout.tsx      # Root providers setup
│   │   └── page.tsx        # Dynamic landing page
│   ├── components/         # Modular layout parts
│   │   ├── ui/             # Core panels & layout components
│   │   ├── layout/         # Desktop Sidebar & Mobile Header
│   │   └── charts/         # ChartJS wrappers
│   ├── lib/                # Shared utilities
│   │   ├── store/          # AppContext and ThemeContext
│   │   ├── emissions.ts    # Calculator formulas
│   │   └── firebase.ts     # Firebase initializers
│   └── styles/             # Global CSS
├── firestore.rules         # Security access rules
└── .env.example            # Environment variables template
```

---

## ⚙️ Setup & Installation

### 1. Prerequisite
Ensure you have **Node.js v20+** and **npm v10+** installed.

### 2. Install Dependencies
Clone the repository and install all modules in the root folder:
```bash
npm install --legacy-peer-deps
```

### 3. Setup Environment variables
Create a `.env` or `.env.local` file using the structure of `.env.example`:
```bash
# Gemini AI
GEMINI_API_KEY=your_gemini_key

# Firebase SDK Client Config
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
...
```

### 4. Running the Development Server
Run the local dev command:
```bash
npm run dev
```
Open **http://localhost:3000** in your browser.

> [!NOTE]
> **Hybrid Fallback Mode (Keyless Run)**
> If the `.env` file is missing or contains empty strings, the platform **automatically activates a mock local storage engine**. All features—including the calculator, AI advisor, chatbot replies, bill analyzer, travel comparisons, and offset forecasts—remain fully functional and interactive using mock databases!

---

## 🔒 Security Rules (Firestore)
The security logic is configured in `firestore.rules`. Deploy rules to Firebase using:
```bash
firebase deploy --only firestore:rules
```
This isolates user data (records are only read/written by their owners) while permitting authenticated users to query global rankings and community challenge metrics.
