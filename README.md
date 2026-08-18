# Skillpath — Learning Platform (React & Framer Code Component)

A modern, responsive landing page and **Framer React Code Component** for **Skillpath**, a fake learning platform. Built with **React 18**, **TypeScript**, **Native Fetch API**, and pure **CSS Grid/Flexbox** to satisfy all requirements of the Junior Developer assignment.

---

## 🌟 Overview

- **Landing Page**: Built as a cohesive single-page application consisting of a Hero section, an interactive Courses catalog, and a Footer.
- **Framer React Code Component**: The courses catalog is implemented as a self-contained React component (`SkillpathCourses.tsx`) that performs asynchronous API fetching internally using the native Fetch API (no Framer Fetch) and exposes two customizable Framer property controls.
- **Flaky API Resilience**: Resiliently handles two live endpoints (`/assignment/course-data` and `/assignment/country-code`) that intentionally fail (~1 in 3 requests with HTTP 404 or 500), supporting independent failure resolution and real retry mechanisms without whole-page refreshes.

---

## 🚀 Features

- **React Code Component**: Self-contained Framer React component (`SkillpathCourses.tsx`) with native `addPropertyControls`.
- **Live REST API Integration**: Dynamically fetches and renders 5 to 10 courses per request.
- **Location-Based Currency Conversion**: Automatically displays prices in Indian Rupees (`₹`) or US Dollars (`$`) according to the detected country code.
- **Flaky API Handling**: Catches HTTP 404, HTTP 500, and network failures with user-friendly error banners and real retry buttons.
- **Independent Partial-Failure Handling**: If course data loads but country detection fails, courses remain visible with a *"Price unavailable"* status and a localized *"Retry Location"* button. Does not guess or default to INR/USD.
- **Skeleton Loaders**: 6 shimmer placeholder cards rendered during data fetching.
- **Zero Results / Empty State**: Dedicated empty state fallback when no courses are returned or search yields 0 matches.
- **Client-Side Search & Category Filter**: Keyword search across course titles, categories, and descriptions, plus dynamic category dropdown filtering.
- **Mathematical Price Sorting**: Sorts courses by true numeric price values (Low to High, High to Low) and alphabetically (A-Z).
- **Refundable Badge**: Displays a green badge exclusively when `refundable === true`.
- **Two-Line Clamped Description**: Course descriptions cleanly truncated to 2 lines (`-webkit-line-clamp: 2`).
- **Two Framer Property Controls**: Non-coders can configure **Accent Color** and **Card Border Radius** directly from Framer's property panel.
- **Responsive 3-2-1 CSS Grid**: 3 columns on Desktop ($\ge 1024\text{px}$), 2 columns on Tablet ($641\text{px} - 1023\text{px}$), and 1 column on Mobile ($\le 640\text{px}$).

---

## 🛠️ Tech Stack

- **Framework**: React 18.3
- **Language**: TypeScript 5.5
- **Platform**: Framer Code Component / Standalone React SPA
- **Build Tool**: Vite 5.4
- **Styling**: Vanilla CSS (CSS Grid, Flexbox, CSS Custom Properties)
- **API Mechanism**: Native JavaScript Fetch API (`window.fetch`, `async`/`await`)
- **Typography**: Plus Jakarta Sans (Google Fonts)

---

## 📡 API Integration

- **Base URL**: `https://syncsphere-hiv6.onrender.com`
- **Authentication**: None required (public endpoints)
- **HTTP Method**: `GET` only

### Endpoints:
1. `GET /assignment/course-data`
   - Returns a JSON array containing 5 to 10 course objects.
   - Fields: `courseName`, `courseCode`, `description`, `mainCategory`, `shortCourse`, `courseType`, `pricePaise`, `priceUsdCents`, `mangoId`, `refundable`.
   - Intentionally fails (~1 in 3 calls) with HTTP 404 or HTTP 500.

2. `GET /assignment/country-code`
   - Returns a JSON object with the user's localized country code: `{"country_code": "IN"}` or `{"country_code": "US"}`.
   - Intentionally fails (~1 in 3 calls) with HTTP 404 or HTTP 500.

---

## 💱 Currency Logic

Pricing is strictly driven by the `/assignment/country-code` response:

- **For India (`IN`)**:
  - Uses `pricePaise` (paise, where 100 paise = ₹1.00).
  - Formula: `pricePaise / 100`
  - Formatted using: `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`
  - *Example*: `199900` paise $\rightarrow$ **₹1,999.00** *(not ₹1,99,900)*.

- **For United States (`US`)**:
  - Uses `priceUsdCents` (cents, where 100 cents = $1.00).
  - Formula: `priceUsdCents / 100`
  - Formatted using: `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`
  - *Example*: `3999` cents $\rightarrow$ **$39.99** *(not $3999)*.

---

## 🛡️ Error & State Handling

The application handles four main operational states and partial-failure situations:

1. **Loading State**:
   - Renders 6 animated shimmer skeleton cards matching real card layout and proportions.
2. **Working / Success State**:
   - Renders the full course grid with calculated prices, category tags, badges, and filters.
3. **Empty State (Zero Results)**:
   - If the API returns `[]` or active filters match 0 courses, displays a clean empty state card with a reset action.
4. **Complete Failure (HTTP 404 / 500 / Network Error)**:
   - Displays a dedicated error card with an explanation and a *"Retry Loading Courses"* button.
5. **Partial Failure (Course API Succeeded, Country API Failed)**:
   - Courses remain fully visible (title, category, 2-line description, refundable badge).
   - Card price displays *"Price unavailable"* with an inline *"Retry"* button.
   - A warning banner appears at the top with a *"Retry Location"* action.
   - **Never guesses currency** or shows misleading rates.

---

## 🎨 Framer Property Controls

The component exposes two official Framer property controls via `addPropertyControls`:

1. **Accent Color** (`ControlType.Color`):
   - Configures brand color across buttons, category pills, focus rings, and badge highlights.
   - Default: `#4f46e5`
2. **Card Radius** (`ControlType.Number`):
   - Configures corner radius for all course cards (0px to 32px).
   - Default: `12px`

---

## 📱 Responsive Design

Structured with pure **CSS Grid**:

- **Desktop ($\ge 1024\text{px}$)**: `grid-template-columns: repeat(3, 1fr)` (3 columns)
- **Tablet ($641\text{px} - 1023\text{px}$)**: `grid-template-columns: repeat(2, 1fr)` (2 columns)
- **Mobile ($\le 640\text{px}$)**: `grid-template-columns: 1fr` (1 column)

Fluidly adapts to variable payloads (5 to 10 courses) without broken rows or overflow.

---

## 📁 Project Structure

```
skillpath/
├── public/
│   └── favicon.ico
├── src/
│   ├── types/
│   │   └── course.ts               # Course, CountryCode, ApiStatus, Props interfaces
│   ├── utils/
│   │   └── currency.ts             # Exact paise/cents unit conversion & Intl formatting
│   ├── services/
│   │   └── courseApi.ts            # Native Fetch API client with timeout and response.ok checks
│   ├── components/
│   │   ├── SkillpathCourses.tsx    # Primary Framer React Code Component (fetch, state, property controls)
│   │   ├── CourseCard.tsx          # Individual course card with 2-line clamp & price logic
│   │   ├── LoadingSkeleton.tsx     # 6-card shimmer skeleton loader
│   │   ├── Hero.tsx                # Hero section (Headline, subhead, smooth scroll CTA)
│   │   ├── Footer.tsx              # Footer section (3 links, copyright)
│   │   └── Navbar.tsx              # Sticky navigation bar
│   ├── styles/
│   │   └── skillpath.css           # Global design tokens, reset, typography, 3-2-1 grid
│   ├── App.tsx                     # Top-level React application container
│   └── main.tsx                    # Application entry point
├── index.html                      # Root HTML with typography & SEO metadata
├── package.json                    # React dependencies & Vite scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite build configuration
└── README.md
```

---

## 🚦 Getting Started

### Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher

### Installation
```bash
git clone https://github.com/harshsingh910/skillpath-junior-developer-assignment.git
cd skillpath-junior-developer-assignment
npm install
```

### Development Server
```bash
npm start
# or: npm run dev
```
Open `http://localhost:3000/` (or displayed port) in your browser.

### Production Build
```bash
npm run build
```
The optimized bundle will be generated in `dist-react/`.

---

## 🤖 AI Usage Disclosure

AI tools (Google Antigravity) were used during development to assist with initial project scaffolding, API response typing verification, and drafting skeleton animation keyframes. All architecture decisions, component design, native `fetch()` error handling (`response.ok`), currency unit math, independent failure retry flows, and responsive CSS Grid styles were reviewed, validated, and refined manually.
