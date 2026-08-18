# Skillpath

Skillpath is a modern, responsive landing page for a learning platform, developed as part of the Junior Developer role assignment. The application features a hero section, an interactive and resilient courses section that pulls live data from an external REST API, and a footer.

The primary technical focus of this project is the **Courses section**, which handles live asynchronous data fetching, graceful error resilience against an intentionally flaky API, independent partial-failure states, localized currency math, skeleton loading, dynamic responsive layouts, and interactive design property controls.

---

## 🌟 Overview

- **Landing Page**: Built as a cohesive single-page application consisting of a Hero, Courses catalog, and Footer.
- **Core Technical Challenge**: Integrating two independent live API endpoints (`/assignment/course-data` and `/assignment/country-code`) that intentionally return HTTP 404 or 500 errors roughly 1 in 3 requests.
- **Resilience Strategy**: Isolating course data fetching from country detection so that a location detection failure does not prevent learners from browsing course contents, while preventing misleading prices from being displayed.

---

## 🚀 Features

- **Live API Integration**: Dynamically fetches and renders between 5 and 10 courses on each load.
- **Location-Based Currency Math**: Automatically displays prices in Indian Rupees (`₹`) or US Dollars (`$`) depending on the detected country code.
- **Flaky API Resilience & Error States**: Gracefully handles HTTP 404, HTTP 500, and network failures with user-friendly error banners and real retry buttons.
- **Independent Partial-Failure Handling**: If courses load successfully but the country endpoint fails, course cards render with a *"Price unavailable"* status and an inline *"Retry"* button without guessing currency.
- **Skeleton Loaders**: Polished animated shimmer placeholder cards rendered during data loading.
- **Zero Results / Empty State**: Dedicated empty state fallback when no courses are returned or when search queries yield zero matches.
- **Real Retry Functionality**: Dedicated retry handlers that re-trigger failed requests without reloading the entire page.
- **Interactive Search & Category Filtering**: Client-side keyword search (title, description, category) and category dropdown filter.
- **Price & Alphabetical Sorting**: Sort courses by price (Low to High, High to Low) or alphabetically (A-Z).
- **Refundable Badge**: Displays a green badge exclusively on courses where `refundable === true`.
- **Two-Line Clamped Description**: Course descriptions cleanly truncated to a maximum of two lines (`-webkit-line-clamp: 2`).
- **Interactive Designer Property Controls**: Allows live customization of **Accent Color** (presets) and **Card Border Radius** (4px to 24px), bound directly to CSS custom properties.
- **Responsive 3-2-1 CSS Grid**: 3 columns on Desktop, 2 columns on Tablet, and 1 column on Mobile.

---

## 🛠️ Tech Stack

- **Framework**: Angular 18.2 (Standalone Components)
- **Language**: TypeScript 5.5
- **Styling**: Vanilla CSS (CSS Grid, Flexbox, CSS Custom Properties / Variables)
- **API Client**: Native JavaScript Fetch API (`window.fetch`, `async`/`await`)
- **Typography**: Plus Jakarta Sans (Google Fonts)
- **Version Control**: Git & GitHub

---

## 📡 API Integration

- **Base URL**: `https://syncsphere-hiv6.onrender.com`
- **Authentication**: None required (public endpoints)
- **HTTP Method**: `GET` only

### Endpoints:
1. `GET /assignment/course-data`
   - Returns a JSON array containing 5 to 10 course objects.
   - Example course fields: `courseName`, `courseCode`, `description`, `mainCategory`, `shortCourse`, `courseType`, `pricePaise`, `priceUsdCents`, `mangoId`, `refundable`.
   - Intentionally fails (~1 in 3 requests) with HTTP 404 or HTTP 500.

2. `GET /assignment/country-code`
   - Returns a JSON object with the user's localized country code: `{"country_code": "IN"}` or `{"country_code": "US"}`.
   - Intentionally fails (~1 in 3 requests) with HTTP 404 or HTTP 500.

---

## 💱 Currency Logic

The pricing displayed on each card is strictly driven by the country code returned from the `/assignment/country-code` endpoint:

- **For India (`IN`)**:
  - Uses `pricePaise` (stored in paise, where 100 paise = ₹1.00).
  - Formula: `pricePaise / 100`
  - Formatted using: `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`
  - *Example*: `199900` paise $\rightarrow$ **₹1,999.00** *(not ₹1,99,900)*.

- **For United States (`US`)**:
  - Uses `priceUsdCents` (stored in cents, where 100 cents = $1.00).
  - Formula: `priceUsdCents / 100`
  - Formatted using: `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`
  - *Example*: `3999` cents $\rightarrow$ **$39.99** *(not $3999)*.

---

## 🛡️ Error & State Handling

The application handles four main operational states and partial-failure situations:

1. **Loading State**:
   - Renders 6 animated shimmer skeleton cards matching the exact dimensions and responsive layout of real course cards.
2. **Success / Working State**:
   - Renders the full course grid with calculated prices, badges, and filters.
3. **Empty State (Zero Results)**:
   - If the API returns `[]` or active filters match 0 courses, displays a clean empty state illustration with a reset option.
4. **Complete Failure (HTTP 404 / 500 / Network Error)**:
   - Displays a dedicated error card explaining the issue with a *"Retry Loading Courses"* button that re-executes the fetch.
5. **Partial Failure (Course API Succeeded, Country API Failed)**:
   - Courses are **not hidden**. All course names, categories, descriptions, and refundable badges are rendered normally.
   - The price section on each card displays *"Price unavailable"* alongside a localized *"Retry"* button.
   - A non-intrusive warning banner appears at the top of the grid with a *"Retry Location"* button.
   - The application **never guesses** the currency (e.g., does not default to INR or USD).

---

## 📱 Responsive Design

The course catalog is structured with pure **CSS Grid**:

- **Desktop ($\ge 1024\text{px}$)**: `grid-template-columns: repeat(3, 1fr)` (3 columns)
- **Tablet ($641\text{px} - 1023\text{px}$)**: `grid-template-columns: repeat(2, 1fr)` (2 columns)
- **Mobile ($\le 640\text{px}$)**: `grid-template-columns: 1fr` (1 column)

The layout fluidly adapts to any number of cards (5, 6, 7, 8, 9, or 10) without orphan styling issues or horizontal scrollbars.

---

## 📁 Project Structure

```
skillpath/
├── public/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── course.model.ts              # Course, CountryCode, ApiStatus, ThemeConfig types
│   │   ├── services/
│   │   │   ├── course.service.ts            # Native Fetch API client, response validation, error handling
│   │   │   └── currency.service.ts          # Paise-to-INR and Cents-to-USD conversion & formatting
│   │   ├── components/
│   │   │   ├── hero/                        # Hero section (Headline, subhead, CTA)
│   │   │   │   ├── hero.component.ts
│   │   │   │   ├── hero.component.html
│   │   │   │   └── hero.component.css
│   │   │   ├── footer/                      # Footer section (3 links, copyright)
│   │   │   │   ├── footer.component.ts
│   │   │   │   ├── footer.component.html
│   │   │   │   └── footer.component.css
│   │   │   └── courses/                     # Main courses orchestrator & property controls
│   │   │       ├── courses.component.ts
│   │   │       ├── courses.component.html
│   │   │       ├── courses.component.css
│   │   │       ├── course-card/             # Course card with two-line clamp & price logic
│   │   │       │   ├── course-card.component.ts
│   │   │       │   ├── course-card.component.html
│   │   │       │   └── course-card.component.css
│   │   │       └── loading-skeleton/        # Animated skeleton loader
│   │   │           ├── loading-skeleton.component.ts
│   │   │           ├── loading-skeleton.component.html
│   │   │           └── loading-skeleton.component.css
│   │   ├── app.component.ts                 # Root layout & CSS Custom Property bindings
│   │   ├── app.component.html
│   │   └── app.component.css
│   ├── index.html                           # Entry HTML & Google Fonts
│   ├── main.ts                              # Application bootstrap
│   └── styles.css                           # Global design tokens and reset
├── angular.json                             # Angular build configuration & style budgets
├── package.json                             # Project dependencies & scripts
├── tsconfig.json                            # TypeScript configuration
└── README.md
```

---

## 🚦 Getting Started

### Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher

### Installation
Clone the repository and install dependencies:
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd skillpath
npm install
```

### Development Server
Run the local dev server:
```bash
npm start
```
Navigate to `http://localhost:4200/` in your browser. The application will automatically reload if you change any source files.

### Production Build
To compile the production bundle:
```bash
npm run build
```
The build artifacts will be stored in the `dist/skillpath/` directory.

---

## 📌 Assignment Notes

This project was built to satisfy all requirements of the Junior Developer assignment, including:
- Utilizing only GET requests on the provided live endpoints.
- Responding gracefully to intentional 404/500 API failures.
- Enforcing exact currency math without guessing.
- Providing two responsive design property controls.
- Keeping the codebase clean, modular, and easy to explain line-by-line.

---

## 🤖 AI Usage Disclosure

AI tools (Google Antigravity) were used during development to assist with initial project scaffolding, API response typing verification, and drafting skeleton animation keyframes. All architecture decisions, component design, native `fetch()` error handling (`response.ok`), currency unit math, independent failure retry flows, and responsive CSS Grid styles were reviewed, validated, and refined manually.

- **Shared AI Conversation Link**: `YOUR_AI_CHAT_SHARED_LINK_HERE`
