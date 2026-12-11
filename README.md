# Personalized Data Aggregation & Analytics Dashboard

A modular, responsive content dashboard that orchestrates external data streams (**News**, **Media**, and **User Analytics**) into a unified interface. Built with **Next.js 15**, **React 19**, **TypeScript**, and **Redux Toolkit**, focusing on state persistence, rendering performance, and resilient error handling.

**Live Demo:** [https://feed.yeshwanth.net](https://feed.yeshwanth.net)

---

## Engineering Architecture

- **Frontend Framework:** Next.js 15.4 (App Router) with React 19 and TypeScript 5 (~96.3% TypeScript codebase) for Server-Side Rendering (SSR) and optimized hydration.
- **State Orchestration:** Redux Toolkit paired with `LocalStorage` persistence for instant user session recovery and layout preferences.
- **Resilient API Layer:** Proxy-based Next.js API routes (`src/app/api`) powered by Axios to normalize disparate data structures, mitigate CORS restrictions, and render fallback states on failed requests.
- **Performance & UI/UX:** Debounced search inputs and memoized component rendering to minimize re-renders during high-frequency filtering, combined with Tailwind CSS, Framer Motion animations, `react-dnd` drag-and-drop reordering, and a dedicated `ThemeManager`.
- **Three-Tier Testing Strategy:**
  - **Unit:** Jest for core utility logic (debouncing, data parsing).
  - **Integration:** React Testing Library for component lifecycle and Redux state interaction validation.
  - **End-to-End (E2E):** Cypress for critical path user journeys (`Search → Filter → Favorite`).

---

## Tech Stack

- **Core:** Next.js 15, React 19, TypeScript 5
- **State & Data:** Redux Toolkit, React Redux, Axios, LocalStorage
- **Styling & Interaction:** Tailwind CSS, Framer Motion, React DnD
- **Quality & Testing:** Jest 30, React Testing Library, Cypress 14, ESLint 9

---

## Project Structure

```text
├── cypress/              # End-to-end test specs and configuration
├── public/               # Static assets, favicon, sitemap.xml, and robots.txt
├── src/
│   ├── app/              # Next.js App Router pages, layout, and proxy API routes
│   ├── components/       # Modular dashboard widgets and ThemeManager
│   ├── lib/              # Data fetching utilities, parsers, and debouncing helpers
│   └── store/            # Redux Toolkit store, slices, and ReduxProvider
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS theme and styling configuration
└── tsconfig.json         # TypeScript compiler configuration
```

---

## Local Development

### Prerequisites

- Node.js 20+ and npm

### Setup & Run

```bash
# 1. Clone the repository
git clone [https://github.com/Yeshwanth-kr/modular-data-aggregator.git](https://github.com/Yeshwanth-kr/modular-data-aggregator.git)
cd modular-data-aggregator

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the dashboard.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the codebase |
| `npm test` | Executes Jest unit and React Testing Library integration suites |
| `npx cypress run` | Runs the headless Cypress E2E test suite |
| `npx cypress open` | Launches the interactive Cypress E2E test runner |

---

## Deployment

Hosted on **Vercel** at [https://feed.yeshwanth.net](https://feed.yeshwanth.net) with automatic deployments triggered on pushes to `main`.

---

## Author

**V Yeshwanth Krishna**  
Engineering Focus: Modular Architecture & Automated QA  
Portfolio: [https://yeshwanth.net](https://yeshwanth.net)  
GitHub: [@Yeshwanth-kr](https://github.com/Yeshwanth-kr)