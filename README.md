# EcoLens AI 🌍
### *Intelligent Carbon Footprint Awareness, AI Audits & Gamified Sustainability Platform*

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-12.14.0-ffca28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-2.5_Flash-orange?style=for-the-badge&logo=google-gemini)](https://deepmind.google/technologies/gemini/)

EcoLens AI is a premium, responsive, and feature-rich sustainability platform designed to measure, visualize, predict, and offset individual carbon footprints. Using advanced Gemini AI models, OCR bill scanning, interactive gamification, and location intelligence, EcoLens AI helps users build eco-friendly habits.

---

## 🚀 Key Modules & Feature Details

### 1. Interactive Carbon Footprint Calculator
* **Multi-Category Tracking:** Inputs for transportation (car km, transit km, flights), home energy (electricity in kWh, gas/heating usage), diet types (vegan, vegetarian, meat-heavy), and water usage.
* **Dynamic Formula Engine:** Translates raw consumer usage metrics into real-time kilograms/tons of CO₂ emissions using standard scientific emission factors.
* **Category Breakdown Chart:** Visualizes exactly where emissions are coming from using interactive Chart.js donut graphs.

### 2. Gemini Vision Photo Auditor
* **AI Image Inspector:** Upload photos of household waste, traffic congestion, appliances, or public recycling spots.
* **Carbon Impact Analysis:** Gemini AI inspects the photo to identify materials (e.g. single-use plastic, old electronics) and outputs a custom Carbon Risk Score (1-100).
* **AI Recommendations:** Outputs 3-4 highly relevant, actionable suggestions for replacing or recycling the scanned items.

### 3. Utility Bill OCR Analyzer
* **Automated Data Extraction:** Upload utility invoice PDFs or photos of electricity/water bills.
* **AI Parser:** Automatically extracts the billing period, total units consumed (kWh), total expenditure, and estimates the resulting carbon emissions, saving users from manual entry.

### 4. Travel Carbon Predictor (Comparison Routing)
* **Route Comparison:** Put in a starting point and destination.
* **Emissions Comparator:** Compares the carbon footprint (CO₂) and estimated costs between Flights, Cars, Buses, and Trains side-by-side using high-contrast comparative bar charts.
* **Greenest Route Indicator:** Clearly highlights the transport mode with the lowest carbon footprint.

### 5. AI Sustainability Advisor & Weekly Planner
* **AI Habit Audits:** Custom sustainability reviews generated dynamically by Gemini AI based on the user's latest calculator logs.
* **7-Day Action Checklist:** A gamified weekly checklist with custom tasks (e.g., "Meatless Monday", "Unplug entertainment vampire loads").
* **XP Incentives:** Checking off tasks updates the user's profile with experience points (XP).

### 6. Challenges, XP & Badge System
* **Levels Progression:** Advance from "Eco Beginner" to "Green Warrior" and finally "Climate Hero" as you earn XP.
* **Badges Chest:** Unlock collection badges for specific achievements:
  * **Footprint Master:** Complete your first full footprint calculation.
  * **Vision Detector:** Use the image auditor for the first time.
  * **Plastic Free:** Complete the 24-hour "No Plastic Day" challenge.
  * **Commute Champion:** Walk/bike to work for 5 days.

### 7. Leaderboard & Community Ranks
* **Social Gamification:** Compete against other global players or demo profiles.
* **Real-time Ranking:** Ranks users based on their overall Eco Score (highest score represents lowest emissions/best habits) and total XP.

### 8. Projections & Carbon Offset Engine
* **Predictive Forecasting:** Generates 3, 6, and 12-month projections comparing your current path vs. your path if you implement all AI advisor recommendations.
* **Net-Zero Tree Offset:** Calculates exactly how many trees you need to plant to completely neutralize your carbon footprint (based on a mature tree absorbing 22kg CO₂ annually).

### 9. Nearby Green Initiatives Map
* **Location Lookup:** Integrates Google Maps API to search for local parks, recycling centers, and NGO green events.
* **Dynamic Geolocation Pinning:** Shows pins for nearby sustainability events.

---

## 🛠 Technology Stack

### Frontend & Routing
* **Framework:** Next.js 16 (App Router structure), React 19, TypeScript
* **Animations:** Framer Motion (for smooth layouts, card hover-microanimations, and modal entries)
* **Styling:** Tailwind CSS v4 (Sleek dark-mode aesthetic with green/lime accent glows)
* **Data Visualizations:** Chart.js + React-Chartjs-2

### Server & AI Integrations
* **Database & Authentication:** Firebase (Firestore database, Firebase Auth, Security Rules)
* **AI Services:** Gemini 2.5 Flash, Gemini Vision, and Gemini Chat APIs

---

## 🔌 Fail-Safe Demo Mode (Keyless Run)
EcoLens AI is designed to run out-of-the-box for hackathon submissions without requiring complex cloud setups:
* **Firebase Keyless Fallback:** If Firebase keys are missing, the app automatically switches to `localStorage`. You can register, log in, save calculations, tick off tasks, and unlock badges—all saved persistently in the browser!
* **Gemini Offline Mock Engine:** If the Gemini API Key is missing, the AI chat, photo scanner, bill analyzer, and advisors dynamically generate highly realistic environmental analyses.

---

## 📁 Project Architecture & Flow

```mermaid
graph TD
    A[User UI / Next.js Client] --> B{Env Keys Configured?}
    
    B -->|Yes| C[Live Firebase Auth / Firestore]
    B -->|Yes| D[Google Gemini 2.5 Flash API]
    
    B -->|No| E[Local Storage Mock State Engine]
    B -->|No| F[Offline Mock Analyzer Engine]
    
    C --> G[Real-time Leaderboard & DB Sync]
    E --> G
    
    D --> H[AI Photo Audits / Bill PDF OCR / Advice]
    F --> H
    
    H --> I[XP Progression & Badges Claimed]
    I --> J[User Dashboard / Carbon Metrics Charts]
```

---

## ⚙️ Installation & Setup

### 1. Prerequisites
Ensure you have **Node.js (v20+)** and **npm (v10+)** installed.

### 2. Clone and Install Dependencies
```bash
# Clone the repository
git clone https://github.com/Praveen5638/carbon-footprint-tracker.git
cd carbon-footprint-tracker

# Install required dependencies
npm install --legacy-peer-deps
```

### 3. Setup Environment Variables (Optional)
To enable live Firebase and Gemini AI services, create a `.env` file in the root directory:
```env
# Gemini AI Key
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Web Client Credentials
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
```
*If left blank, the platform automatically launches in the **Fail-Safe Demo Mode**.*

### 4. Run the Application
```bash
# Launch development server
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

### 5. Build for Production
```bash
# Build static assets & check types
npm run build

# Start production server
npm run start
```

---

## 🔒 Firebase Security Rules
The security configuration file `firestore.rules` is included in the root folder. You can deploy it to secure user records:
```bash
firebase deploy --only firestore:rules
```
This restricts profile writes, image logs, and travel history exclusively to the authenticated owner.

---

## 🌍 Contribution
Created for Hackathon Presentation. Built with ❤️ for a Greener Tomorrow.
