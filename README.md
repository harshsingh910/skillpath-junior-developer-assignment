# Skillpath — Learning Platform (Angular Implementation)

A modern, resilient, and responsive landing page for **Skillpath**, a fake learning platform. Built with **Angular 18 (Standalone Components)**, **TypeScript**, **Native Fetch API**, and **CSS Grid/Flexbox**.

---

## 🎯 Overview & Key Features

- **Angular 18 Standalone Architecture**: Clean, modular structure using Angular's modern standalone components without unnecessary module overhead.
- **Native Fetch API**: Strictly uses `window.fetch` with explicit `response.ok` validation to handle HTTP status codes (200, 404, 500) and network failures gracefully.
- **Flaky API Resilience & Partial Error Handling**:
  - The assignment API intentionally fails ~1 in 3 times (returning 404 or 500).
  - Handles **4 core situations**: Loading (Shimmer Skeletons), Error (with Retry), Empty State (Zero results), and Success.
  - Handles **partial failure independently**: If course data succeeds but country code fails, course cards are displayed with an inline *"Price unavailable"* state and a localized *"Retry Location"* action, avoiding misleading guessed currencies.
- **Exact Currency Conversion**:
  - **India (`IN`)**: `pricePaise / 100` $\rightarrow$ `₹1,999.00` formatted with `Intl.NumberFormat('en-IN')`.
  - **United States (`US`)**: `priceUsdCents / 100` $\rightarrow$ `$39.99` formatted with `Intl.NumberFormat('en-US')`.
- **Dynamic 3-2-1 Responsive CSS Grid**:
  - **Desktop ($\ge 1024\text{px}$)**: 3 columns
  - **Tablet ($641\text{px} - 1023\text{px}$)**: 2 columns
  - **Mobile ($\le 640\text{px}$)**: 1 column
  - Adapts fluidly to variable course counts (5 to 10 courses).
- **Two Live Design Property Controls**:
  - Non-coders / designers can adjust **Accent Color** (presets) and **Card Border Radius** (4px to 24px) in real-time, bound directly to CSS custom properties.
- **High-Value Enhancements**:
  - Search keyword filtering
  - Category filtering
  - Price and name sorting
  - "Refundable" badge (rendered strictly when `refundable === true`)
  - Two-line clean description truncation (`-webkit-line-clamp: 2`).

---

## 🛠️ Technology Stack

- **Framework**: Angular 18.2 (Standalone Components)
- **Language**: TypeScript 5.5
- **Styling**: Vanilla CSS with CSS Custom Properties & CSS Grid (No Tailwind/Bootstrap)
- **API Client**: Native JavaScript Fetch API (`fetch()`, `async`/`await`)
- **Fonts**: Plus Jakarta Sans (Google Fonts)

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v20.x` or higher
- npm `v10.x` or higher

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm start
# or: ng serve

# 3. Open your browser
# Navigate to http://localhost:4200/
```

### Production Build

```bash
npm run build
```

The compiled output will be generated in the `dist/skillpath/` directory.

---

## 📡 API Endpoints

- **Base URL**: `https://syncsphere-hiv6.onrender.com`
- **Course Data**: `GET /assignment/course-data`
  - Returns an array of 5–10 course objects with fields: `courseName`, `courseCode`, `description`, `mainCategory`, `shortCourse`, `courseType`, `pricePaise`, `priceUsdCents`, `mangoId`, `refundable`.
- **Country Detection**: `GET /assignment/country-code`
  - Returns `{"country_code": "IN"}` or `{"country_code": "US"}`.

---

## 🧱 Architecture & Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── course.model.ts          # Course, CountryCode, ApiStatus, ThemeConfig types
│   ├── services/
│   │   ├── course.service.ts        # Native fetch API client, response validation, error mapping
│   │   └── currency.service.ts      # Precise currency math (paise -> INR, cents -> USD)
│   ├── components/
│   │   ├── hero/                    # Hero section (Headline, subhead, CTA button)
│   │   ├── footer/                  # Footer section (3 links, copyright)
│   │   └── courses/                 # Main courses orchestrator & property controls
│   │       ├── course-card/         # Individual course card with 2-line clamp & price logic
│   │       └── loading-skeleton/    # 6-card shimmer skeleton loader
│   ├── app.component.ts             # Root component managing global layout & CSS variables
│   ├── app.component.html
│   └── app.component.css
├── styles.css                       # Global design tokens and reset
└── index.html                       # Entry HTML with typography & SEO meta
```

---

## 💡 Framer vs. Angular Technical Note

The assignment prompt specifically asks for a React code component for native Framer embedding. Because this implementation is built using **Angular 18**:
1. It delivers all required UI, responsive grid, flaky API handling, currency logic, and property controls as a standalone single-page application.
2. In native Framer, property controls are defined using `addPropertyControls(Component, { ... })` from the `'framer'` npm package. In this Angular implementation, we emulate this with `@Input()` configuration and real-time CSS Custom Property bindings (`--accent-color`, `--card-border-radius`).
3. If submitting to a Framer React canvas, the exact component conversion involves wrapping the fetch calls in a `useEffect` hook, storing state with `useState`, and exporting `addPropertyControls`. (See the interview guide in the repo documentation for full conversion details).
