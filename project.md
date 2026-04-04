# 🥗 NutriTrack — *Eat Smart. Live Better.*

> **Your all-in-one intelligent nutrition companion — track meals, plan diets, monitor hydration, and achieve your health goals with AI-powered precision.**

---

## 📌 Table of Contents

1. [Problem Statement](#problem-statement)
2. [Solution Overview](#solution-overview)
3. [Key Features](#key-features)
4. [Advanced UI/UX Features](#advanced-uiux-features)
5. [Tech Stack](#tech-stack)
6. [System Architecture](#system-architecture)
7. [Folder Structure](#folder-structure)
8. [How It Works](#how-it-works)
9. [Installation & Setup](#installation--setup)
10. [Future Enhancements](#future-enhancements)
11. [Challenges & Solutions](#challenges--solutions)
12. [Demo / Usage](#demo--usage)
13. [Contributors](#contributors)

---

## 🚨 Problem Statement

### The Problem

Over **2 billion people** worldwide are affected by poor nutrition — whether from overeating, undereating, or simply not knowing what they're consuming. Despite health being a top priority for most individuals, nutrition tracking remains **inaccessible, complex, and boring** for the average person.

### Why It Matters

- Most calorie-tracking apps are cluttered, expensive, or require barcode scanning.
- People in South Asian and regional contexts lack apps that understand **local foods** (dal, roti, samosa, khichdi, etc.).
- Diet planning is often generic and does not adapt to **personal body metrics or goals**.
- Water intake — one of the simplest health habits — is consistently ignored.
- Users have no easy way to understand **what nutrients they're actually consuming**.

### Who Is Affected

- Health-conscious individuals (18–45 years) looking to manage weight.
- Fitness beginners who don't know where to start.
- People in South Asia and emerging markets who want food-culture-relevant tracking.
- Students and professionals with little time for complex health apps.

---

## 💡 Solution Overview

**NutriTrack** is a beautifully designed, AI-powered web application that makes nutrition simple, personal, and engaging.

It combines a **rich food knowledge base** (nutrients per food category), an **intelligent diet planner**, a **water tracker**, and a **real-time calorie calculator** — all in one seamless experience. Powered by the **Gemini API**, NutriTrack also gives users AI-generated diet summaries, meal suggestions, and nutritional insights in plain English.

NutriTrack doesn't just track — it **educates, motivates, and guides** users toward a healthier lifestyle.

---

## 🚀 Key Features

### 1. 🍎 FoodOS — Food Knowledge Base

A beautiful, card-based encyclopedia of food categories:

- **Categories**: Fruits, Vegetables, Grains & Cereals, Dairy, Nuts & Seeds, Proteins, Legumes, Beverages, and more.
- Each category page shows individual food cards with:
  - Calories per 100g
  - Macronutrients: Protein, Carbohydrates, Fat, Fiber
  - Micronutrients: Vitamins, Minerals
  - Health benefits and usage tips
  - Visual icons and imagery
- Data stored in a **structured TypeScript/JSON data file** for fast, offline-first access.
- **Search & filter** within categories by name or nutrient content.
- **Compare foods** side-by-side within the same category.

### 2. 🥙 Smart Diet Planner

A personalized diet plan generator based on user input:

- **User Inputs**: Age, gender, weight (kg), height (cm), activity level, and goal.
- **Goals supported**: Lose Weight, Gain Weight, Maintain Weight, Build Muscle, Improve Stamina.
- Calculates **BMI**, **BMR** (Basal Metabolic Rate), and **TDEE** (Total Daily Energy Expenditure).
- Generates a **7-day or daily meal plan** with:
  - Breakfast, Lunch, Dinner, Snacks
  - Calorie targets per meal
  - Macronutrient distribution (carbs/protein/fat split)
- Includes **Indian/regional food options** by default.
- AI-enhanced suggestions powered by **Gemini API** — explains *why* a plan works for the user's body type.
- Plans are **saved locally** and can be exported as PDF.

### 3. 💧 Water Intake Tracker

A simple, satisfying hydration tracker:

- Users set a **daily water goal** (default: 8 glasses / 2L based on body weight formula).
- Log water intake in cups, ml, or bottles with one tap.
- **Animated progress indicator** (filling glass / circular progress).
- **Streak tracker** — shows consecutive days of hitting hydration goals.
- Reminders (via browser notifications if permitted).
- Daily intake history displayed in a weekly chart.

### 4. 🔥 Daily Calorie Calculator

A freeform, conversational calorie counter:

- Users type what they ate in plain text (e.g., "banana, dal rice, 2 samosas, chai").
- NutriTrack intelligently parses the input and maps it to known food items.
- Displays:
  - Calories per item
  - Total daily calorie intake
  - Calorie breakdown by meal (morning / afternoon / evening)
  - Comparison against user's TDEE target
- Supports **vague inputs** like "medium bowl of rice" or "small cup of chai".
- **AI Summary powered by Gemini API**: Receives user's food log and generates a plain-English nutritional summary — what was good, what was missing, and what to improve tomorrow.

### 5. 🤖 AI Nutrition Insights (Gemini API)

- **Diet Plan Summaries**: Explains the generated plan in friendly, simple language.
- **Meal Feedback**: After logging food, AI tells the user: *"You had a low-protein day. Consider adding eggs or dal to tomorrow's breakfast."*
- **Food Q&A**: Users can ask nutrition questions like *"Is paneer good for weight loss?"* or *"How much protein does moong dal have?"*
- **Paragraph Summarizer**: Paste any nutrition article or diet advice, and Gemini summarizes it in 3–5 bullet points — cutting through the noise instantly.

### 6. 📊 Dashboard & Progress Overview

- Unified dashboard showing:
  - Today's calorie progress (ring chart)
  - Water intake (animated bar)
  - Current diet plan summary
  - BMI indicator
  - Weekly trend graphs
- Personalized **daily greeting** and motivational quote.
- Quick-add shortcuts for frequent meals.

---

## 🎨 Advanced UI/UX Features

### 1. Smooth Page Transitions & Animations

**Implementation**: Using **Framer Motion** with `AnimatePresence` wrapped around the Next.js `<App />` component.

- Each page entrance uses a custom variant: `fade + slide up` for content pages, `scale` for modals.
- Route changes trigger exit animations before new page mounts.
- Food category cards animate in with **staggered delays** using `motion.div` with `staggerChildren`.

```tsx
const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
};
```

### 2. Animated SVG Icons

**Implementation**: Custom SVG icons with **CSS stroke-dashoffset animation** and **Framer Motion path drawing**.

- Water drop icon animates on each intake log.
- Food category icons use morphing paths on hover.
- Progress ring in dashboard is a pure SVG circle with animated `stroke-dasharray`.
- Checkmark SVGs appear with a draw-on effect when goals are completed.

### 3. Scroll-Based Animations

**Implementation**: **Intersection Observer API** with custom React hooks, enhanced by Framer Motion's `useInView`.

- Food cards in the FoodOS page animate as they enter the viewport.
- Nutrition info bars (progress bars for macros) animate width from 0 to full on scroll.
- Dashboard stats "count up" on first visibility using a custom `useCountUp` hook.
- Section headings use a **clip-path reveal** animation.

### 4. Full Mobile Responsiveness

**Implementation**: **Tailwind CSS** responsive prefixes (`sm:`, `md:`, `lg:`) with a mobile-first approach.

- Bottom navigation bar on mobile; side navigation on desktop.
- Food category grid adjusts: 1 column (mobile) → 2 (tablet) → 4 (desktop).
- Touch-friendly water intake buttons with large tap targets (min 48×48px).
- All modals become full-screen bottom sheets on mobile.

### 5. Light / Dark Mode Toggle

**Implementation**: Next.js `ThemeProvider` (via **next-themes**) with CSS variables.

- System preference auto-detected on first load.
- Toggle persists via `localStorage`.
- Smooth 300ms color transition using `transition: color, background-color`.
- Separate illustration sets for light/dark mode (food icons adjust tones).

```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #1a1a2e;
  --accent: #22c55e;
}
[data-theme="dark"] {
  --bg-primary: #0f172a;
  --text-primary: #f1f5f9;
  --accent: #4ade80;
}
```

### 6. Custom Cursor Effects

**Implementation**: A custom cursor component using `mousemove` event listener with `requestAnimationFrame` for performance.

- Default: Small circular cursor with subtle glow in accent color.
- On food cards: Cursor morphs into a 🍎 emoji indicator.
- On buttons: Cursor expands with a magnetic pull effect.
- On text: Cursor transforms into a text I-beam with color.
- Hidden on mobile/touch devices.

### 7. Micro-Interactions

- **Water Log Button**: Ripple effect on click + glass fill animation.
- **Food Cards**: Lift shadow + scale on hover; nutrient bar previews slide in.
- **Calorie Input**: Real-time calorie counter updates as user types (debounced).
- **Diet Plan Toggle**: Smooth accordion expand/collapse.
- **Goal Completion**: Confetti burst animation using `canvas-confetti`.
- **Form Fields**: Floating labels + green border glow on valid input.

### 8. Error Handling (UI + API Level)

**UI Level**:
- Friendly error illustrations (not raw error text) for empty states and failures.
- Toast notifications for success/warning/error states using **react-hot-toast**.
- Input validation with inline, real-time error messages.
- Skeleton loaders for all async content — no layout shift.

**API Level**:
- All Gemini API calls wrapped in `try/catch` with exponential backoff retry (max 3 attempts).
- Graceful degradation: if AI summary fails, static fallback text is shown.
- Rate limiting handled client-side with request throttling.
- Network failure detected via `navigator.onLine` with offline banner.

```ts
async function callGeminiWithRetry(prompt: string, retries = 3): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await geminiClient.generateContent(prompt);
      return res.response.text();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, 1000 * 2 ** i));
    }
  }
}
```

### 9. PWA (Progressive Web App)

**Implementation**: **next-pwa** plugin with a service worker strategy.

- `manifest.json` with app name, icons (192×192, 512×512), theme color, and `standalone` display.
- **Offline support**: FoodOS data (JSON) cached via service worker — works without internet.
- **Install prompt**: Custom "Add to Home Screen" banner with dismiss option.
- Background sync for water logs (queued when offline, synced on reconnect).
- Push notifications (opt-in) for hydration reminders.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + CSS Variables |
| **Animations** | Framer Motion, canvas-confetti |
| **State Management** | Zustand (global state), React Query (async data) |
| **AI / LLM** | Google Gemini API (`gemini-1.5-flash`) |
| **Data Storage** | TypeScript/JSON static files + `localStorage` (client) |
| **Charts** | Recharts |
| **PWA** | next-pwa |
| **Notifications** | react-hot-toast |
| **Icons** | Lucide React + custom SVGs |
| **Theming** | next-themes |
| **Form Handling** | React Hook Form + Zod validation |
| **PDF Export** | jsPDF + html2canvas |
| **Dev Tools** | ESLint, Prettier, Husky |

---

## 🏗 System Architecture

```
User (Browser / PWA)
        │
        ▼
┌──────────────────────────────────┐
│         Next.js Frontend         │
│                                  │
│  ┌─────────┐   ┌──────────────┐  │
│  │  Pages  │   │  Components  │  │
│  │ FoodOS  │   │ FoodCard     │  │
│  │ Planner │   │ WaterTracker │  │
│  │ Water   │   │ CalorieLog   │  │
│  │ Calorie │   │ Dashboard    │  │
│  │Dashboard│   │ AIChat       │  │
│  └────┬────┘   └──────────────┘  │
│       │                          │
│  ┌────▼──────────────────────┐   │
│  │       Zustand Store        │   │
│  │  userProfile, mealLog,     │   │
│  │  waterLog, dietPlan        │   │
│  └────┬──────────────────────┘   │
└───────┼──────────────────────────┘
        │
        ├──────────────────────────┐
        │                          │
        ▼                          ▼
┌───────────────┐        ┌─────────────────────┐
│ Static Data   │        │   Gemini API         │
│ (TS/JSON)     │        │   (Google AI Studio) │
│               │        │                      │
│ foods.ts      │        │  - Diet summaries    │
│ nutrients.ts  │        │  - Meal feedback     │
│ categories.ts │        │  - Article summarize │
│ recipes.ts    │        │  - Food Q&A          │
└───────────────┘        └─────────────────────┘
        │
        ▼
┌───────────────────┐
│  localStorage /   │
│  IndexedDB (PWA)  │
│                   │
│  - User profile   │
│  - Daily logs     │
│  - Water history  │
│  - Meal plans     │
└───────────────────┘
```

**Flow Summary**:
1. User opens the app → Next.js serves the PWA shell instantly.
2. Static food data loads from TypeScript files (no API needed for FoodOS).
3. User inputs (calorie log, profile) are managed by Zustand and persisted to `localStorage`.
4. For AI features (diet plan explanation, food summary), a request is sent to the **Gemini API** via a Next.js API Route (server-side, to protect the API key).
5. Responses are displayed with animations and stored for session reference.

---

## 📁 Folder Structure

```
nutritrack/
├── public/
│   ├── icons/                    # PWA icons (192, 512)
│   ├── images/                   # Food category images
│   └── manifest.json             # PWA manifest
│
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout (theme, fonts)
│   │   ├── page.tsx              # Dashboard home
│   │   ├── foods/
│   │   │   ├── page.tsx          # FoodOS category grid
│   │   │   └── [category]/
│   │   │       ├── page.tsx      # Category food list
│   │   │       └── [food]/
│   │   │           └── page.tsx  # Individual food detail
│   │   ├── planner/
│   │   │   └── page.tsx          # Diet planner
│   │   ├── water/
│   │   │   └── page.tsx          # Water tracker
│   │   ├── calories/
│   │   │   └── page.tsx          # Calorie calculator
│   │   └── api/
│   │       └── gemini/
│   │           └── route.ts      # Gemini API proxy route
│   │
│   ├── components/
│   │   ├── ui/                   # Reusable primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── ProgressRing.tsx
│   │   ├── foods/
│   │   │   ├── CategoryCard.tsx
│   │   │   ├── FoodCard.tsx
│   │   │   ├── NutrientBar.tsx
│   │   │   └── FoodCompare.tsx
│   │   ├── planner/
│   │   │   ├── ProfileForm.tsx
│   │   │   ├── BMICalculator.tsx
│   │   │   ├── MealPlanCard.tsx
│   │   │   └── PlanSummaryAI.tsx
│   │   ├── water/
│   │   │   ├── WaterGlass.tsx
│   │   │   ├── IntakeButton.tsx
│   │   │   └── StreakBadge.tsx
│   │   ├── calories/
│   │   │   ├── FoodLogInput.tsx
│   │   │   ├── CalorieBreakdown.tsx
│   │   │   └── AIFeedback.tsx
│   │   ├── dashboard/
│   │   │   ├── StatsCard.tsx
│   │   │   ├── WeeklyChart.tsx
│   │   │   └── QuickAdd.tsx
│   │   └── layout/
│   │       ├── Navbar.tsx
│   │       ├── Sidebar.tsx
│   │       ├── BottomNav.tsx
│   │       ├── ThemeToggle.tsx
│   │       └── CustomCursor.tsx
│   │
│   ├── data/
│   │   ├── categories.ts         # Food category definitions
│   │   ├── fruits.ts             # Fruit nutrition data
│   │   ├── vegetables.ts         # Vegetable nutrition data
│   │   ├── grains.ts             # Grains & cereals data
│   │   ├── dairy.ts              # Dairy data
│   │   ├── nuts.ts               # Nuts & seeds data
│   │   ├── proteins.ts           # Protein foods data
│   │   ├── legumes.ts            # Legumes/pulses data
│   │   └── index.ts              # Barrel export
│   │
│   ├── hooks/
│   │   ├── useWaterTracker.ts
│   │   ├── useCalorieLog.ts
│   │   ├── useDietPlanner.ts
│   │   ├── useCountUp.ts
│   │   ├── useInView.ts
│   │   └── useTheme.ts
│   │
│   ├── store/
│   │   ├── userStore.ts          # User profile & goals
│   │   ├── waterStore.ts         # Water logs
│   │   ├── mealStore.ts          # Calorie logs
│   │   └── plannerStore.ts       # Diet plan state
│   │
│   ├── lib/
│   │   ├── gemini.ts             # Gemini API client
│   │   ├── calculations.ts       # BMI, BMR, TDEE formulas
│   │   ├── foodParser.ts         # NLP food text parser
│   │   └── utils.ts              # General utilities
│   │
│   ├── types/
│   │   ├── food.ts               # Food & nutrient types
│   │   ├── user.ts               # User profile types
│   │   └── planner.ts            # Diet plan types
│   │
│   └── styles/
│       ├── globals.css           # CSS variables + base
│       └── animations.css        # Keyframe animations
│
├── .env.local                    # Environment variables
├── next.config.ts                # Next.js + PWA config
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json
└── package.json
```

---

## 🔄 How It Works

### Step-by-Step User Journey

#### FoodOS

```
User opens Foods page
      ↓
Category cards render with staggered animation
      ↓
User clicks "Fruits"
      ↓
Page transitions → Fruit list loads from fruits.ts (instant, no API)
      ↓
User clicks "Banana"
      ↓
Nutrient breakdown displayed with animated bars
Macros: Carbs 23g | Protein 1.1g | Fat 0.3g
Vitamins, minerals, health benefits shown
```

#### Diet Planner

```
User fills profile form: Age 24, 70kg, 170cm, Goal: Lose Weight
      ↓
BMI calculated: 24.2 (Normal)
BMR calculated: ~1700 kcal/day
TDEE (moderate activity): ~2635 kcal/day
Deficit target: 2135 kcal/day
      ↓
7-day meal plan generated from local food data
matching calorie & macro targets
      ↓
Gemini API called → Returns plain-English plan explanation
"Your plan focuses on a 500 kcal daily deficit. High-protein
breakfasts will reduce cravings throughout the day..."
      ↓
Plan displayed as day-by-day cards, exportable as PDF
```

#### Calorie Calculator

```
User types: "banana, dal rice, 2 samosas, chai"
      ↓
foodParser.ts tokenizes input → matches against food database
banana → 89 kcal | dal rice → ~350 kcal | samosa ×2 → 300 kcal | chai → 50 kcal
      ↓
Total: ~789 kcal shown with animated count-up
Breakdown chart displayed by meal time
      ↓
Gemini API → Nutritional summary generated
"Good fiber intake from dal. Consider adding green vegetables
to improve micronutrient coverage."
```

#### Water Tracker

```
User opens Water page → Daily goal displayed (e.g., 2.5L)
      ↓
User taps "Add 250ml" → Animated glass fills
Progress ring updates → Toast: "Great! 1L down, 1.5L to go"
      ↓
At 100% → Confetti animation + streak counter increments
      ↓
Weekly history chart updates
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js >= 18.x
- npm or pnpm
- Google Gemini API Key ([Get one here](https://aistudio.google.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/nutritrack.git
cd nutritrack
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root:

```env
# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key_here

# App Config
NEXT_PUBLIC_APP_NAME=NutriTrack
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> ⚠️ Never expose `GEMINI_API_KEY` on the client side. Always use it via Next.js API Routes.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm start
```

### 6. Install as PWA

In your browser, click the install icon in the address bar (or "Add to Home Screen" on mobile) to install NutriTrack as a native app.

---

## 🔮 Future Enhancements

### AI Improvements
- **Voice Input**: Log meals via voice using Web Speech API + Gemini transcription.
- **Photo-based food recognition**: Upload a photo of your plate → AI identifies food items and estimates calories (Gemini Vision).
- **Personalized AI Coach**: A persistent AI nutrition assistant with memory of past logs.
- **Smart meal substitutions**: "I don't have eggs — what can I use instead with similar protein?"

### Data & Content
- Backend integration (Supabase/PostgreSQL) for cross-device sync.
- Recipe database with full nutritional breakdown.
- Restaurant & branded food database (Indian fast food chains, etc.).
- Barcode scanner for packaged food (Open Food Facts API integration).

### Performance & Scale
- Edge caching for Gemini API responses (common food queries).
- Server-side user accounts with OAuth (Google Sign-In).
- Analytics dashboard for tracking long-term health trends (weeks/months).

### Community Features
- Share diet plans with friends.
- Community meal ideas board.
- Leaderboard for hydration streaks.

### Health Integrations
- Apple Health / Google Fit sync.
- Wearable data (steps → calorie burn adjustment).
- Sleep tracking influence on calorie recommendations.

---

## 🧗 Challenges & Solutions

| Challenge | Solution |
|---|---|
| **Parsing freeform food text** ("2 samosas and a small chai") | Custom `foodParser.ts` with tokenization, quantity detection, and fuzzy matching against the food database. Falls back to Gemini for unknown items. |
| **Indian food data accuracy** | Manually curated nutrition data for 200+ common Indian foods, cross-referenced with ICMR nutritional tables and USDA data. |
| **Gemini API rate limits** | Client-side request throttling + server-side caching of common queries with a TTL. |
| **Offline functionality** | Service worker caches all static food data and UI shell. Water/calorie logs saved to IndexedDB, synced when online. |
| **PWA + Next.js App Router** | Used `next-pwa` with custom service worker registration compatible with App Router's streaming. |
| **Mobile UX for complex forms** | Multi-step wizard with progress indicator for diet planner; large tap targets; bottom-sheet modals for mobile. |
| **Performance with large food dataset** | Food data split by category (code-split) — only the relevant category file loads when needed. |
| **Hydration reminder accuracy** | Calculated recommended intake using weight-based formula (35ml/kg body weight) rather than a fixed 8-glass rule. |

---

## 🎬 Demo / Usage

### Example 1 — Quick Calorie Check

```
Input:  "I ate 2 rotis, sabzi, curd rice, and a guava today"
Output:
  → 2 Rotis:      ~160 kcal
  → Mixed Sabzi:  ~120 kcal
  → Curd Rice:    ~200 kcal
  → Guava (1 med): ~68 kcal
  ─────────────────────────
  Total: ~548 kcal

AI Feedback: "Well-balanced meal! Low in fat and rich in fiber.
Consider adding a protein source like dal or paneer to meet
your daily protein goal of 56g."
```

### Example 2 — Diet Plan Generation

```
Profile: Female | 28 yrs | 65kg | 162cm | Goal: Lose Weight | Activity: Moderate

BMI: 24.8 | BMR: 1450 kcal | TDEE: 2247 kcal | Target: 1747 kcal/day

Day 1 Plan:
  Breakfast: Oats with banana + green tea       → 320 kcal
  Lunch:     Dal, brown rice, cucumber raita    → 520 kcal
  Snack:     Handful of almonds + buttermilk    → 180 kcal
  Dinner:    Grilled paneer + salad + roti (1)  → 430 kcal
  ──────────────────────────────────────────────────────
  Total: 1,450 kcal | Protein: 62g | Carbs: 180g | Fat: 42g
```

### Example 3 — Food Detail (FoodOS)

```
Food: Moong Dal (100g, cooked)
  Calories:    104 kcal
  Protein:     7.0 g
  Carbs:       18.3 g
  Fat:         0.4 g
  Fiber:       4.1 g
  Iron:        1.4 mg
  Folate:      159 mcg
  
Health Benefits:
  ✅ High in plant-based protein
  ✅ Easy to digest — ideal for all age groups
  ✅ Rich in folate — great for expectant mothers
  ✅ Low glycemic index — suitable for diabetics
```

---

## 👥 Contributors

| Name | Role |
|---|---|
| [Your Name] | Full-Stack Developer, Product Designer |

---

## 📄 License

MIT License — Free to use, modify, and distribute.

---

<div align="center">

**Built with 💚 for healthier lives.**

*NutriTrack — Eat Smart. Live Better.*

</div>
