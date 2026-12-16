# 📰 Personalized Data Aggregation & Analytics Dashboard

[![Live Site](https://img.shields.io/badge/Live_Site-feed.yeshwanth.net-0f172a?style=flat-square&logo=vercel&logoColor=white)](https://feed.yeshwanth.net/)
[![Next.js](https://img.shields.io/badge/Next.js-15.4-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ed?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088ff?style=flat-square&logo=githubactions&logoColor=white)](https://github.com/Yeshwanth-kr/modular-data-aggregator/actions)

A modular, responsive content dashboard that orchestrates external data streams (**News**, **Media**, and **User Analytics**) into a unified interface. Built with **Next.js 15**, **React 19**, **TypeScript**, and **Redux Toolkit**, focusing on state persistence, rendering performance, resilient error handling, and automated quality gates.

🔗 **Live Demo:** [https://feed.yeshwanth.net](https://feed.yeshwanth.net)

---

## 🏗️ Engineering Architecture

- **Frontend Framework:** Next.js 15.4 (App Router) with React 19 and TypeScript 5 (~96.3% TypeScript codebase) for Server-Side Rendering (SSR), standalone builds, and optimized hydration.
- **State Orchestration:** Redux Toolkit paired with `LocalStorage` persistence for instant user session recovery and layout preferences.
- **Resilient API Layer:** Proxy-based Next.js API routes (`src/app/api`) powered by Axios to normalize disparate data structures, mitigate CORS restrictions, keep upstream API keys server-side, and render fallback states on failed requests.
- **Performance & UI/UX:** Debounced search inputs and memoized component rendering to minimize re-renders during high-frequency filtering, combined with Tailwind CSS, Framer Motion animations, `react-dnd` drag-and-drop reordering, and a dedicated `ThemeManager`.
- **Three-Tier Testing Strategy:**
  - **Unit:** Jest for core utility logic (debouncing, data parsing).
  - **Integration:** React Testing Library for component lifecycle and Redux state interaction validation.
  - **End-to-End (E2E):** Cypress for critical path user journeys (`Search → Filter → Favorite`).
- **SEO, PWA & Agentic Discovery:** Configured with `WebApplication` JSON-LD structured data, Open Graph/Twitter cards, PWA icons (`site.webmanifest`), `sitemap.xml`, `robots.txt`, `llms.txt`, and an ARD v0.91 `.well-known/ard.json` manifest.

---

## 🛠️ Tech Stack

- **Core:** Next.js 15.4, React 19, TypeScript 5
- **State & Data:** Redux Toolkit, React Redux, Axios, LocalStorage
- **Styling & Interaction:** Tailwind CSS, Framer Motion, React DnD
- **Quality & Testing:** Jest 30, React Testing Library, Cypress 14, ESLint 9 (`--max-warnings 0`)
- **DevOps & Infrastructure:** Docker (Multi-stage Node 22 Alpine), GitHub Actions, Trivy, Lighthouse CI, Vercel CLI

---

## 📂 Project Structure

```text
modular-data-aggregator/
├── .github/
│   ├── workflows/                      # Lint, Jest, Next.js build, Trivy scan, Vercel deploy & Lighthouse CI
│   └── dependabot.yml                  # Automated weekly npm, GitHub Actions & Docker updates
├── cypress/                            # End-to-end test specs and configuration
├── public/
│   ├── .well-known/
│   │   └── ard.json                    # Agentic Resource Discovery (ARD v0.91) manifest
│   ├── apple-touch-icon.png            # iOS home screen icon (180x180)
│   ├── favicon-96x96.png               # High-DPI PNG favicon
│   ├── favicon.ico                     # Multi-size legacy ICO favicon
│   ├── llms.txt                        # LLM & AI agent documentation
│   ├── robots.txt                      # Crawler directives
│   ├── site.webmanifest                # Web App Manifest
│   ├── sitemap.xml                     # XML sitemap
│   ├── web-app-manifest-192x192.png    # PWA maskable icon (192x192)
│   └── web-app-manifest-512x512.png    # PWA maskable icon (512x512)
├── src/
│   ├── app/                            # Next.js App Router pages, layout, and proxy API routes
│   ├── components/                     # Modular dashboard widgets and ThemeManager
│   ├── lib/                            # Data fetching utilities, parsers, and debouncing helpers
│   └── store/                          # Redux Toolkit store, slices, and ReduxProvider
├── docker-compose.yml                  # Local container orchestration with healthcheck
├── Dockerfile                          # Multi-stage standalone Next.js production container
├── next.config.ts                      # Standalone output & /.well-known headers
├── package.json                        # Scripts & dependencies
├── tailwind.config.ts                  # Tailwind CSS theme and styling configuration
├── tsconfig.json                     # TypeScript compiler configuration
└── vercel.json                         # Manual Git deploy & security/CORS headers
```

---

## 🚀 Local Development & Docker

### Prerequisites

- Node.js 20+ (Node 22 LTS recommended) and npm

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/Yeshwanth-kr/modular-data-aggregator.git
cd modular-data-aggregator

# 2. Install dependencies
npm install

# 3. Configure environment variables
echo "NEXT_PUBLIC_NEWS_API_KEY=your_newsapi_key" > .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the dashboard.

### Docker Deployment

```bash
# Using Docker Compose
docker compose up -d --build

# Or using Docker CLI directly
docker build -t modular-data-aggregator:latest .
docker run -d -p 3000:3000 --env-file .env.local --name modular-data-aggregator modular-data-aggregator:latest
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized standalone production build |
| `npm run start` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the codebase with zero-warning enforcement |
| `npm test` | Executes Jest unit and React Testing Library integration suites |
| `npx cypress run` | Runs the headless Cypress E2E test suite |
| `npx cypress open` | Launches the interactive Cypress E2E test runner |

---

## ⚙️ CI/CD & Deployment

Hosted on **Vercel** at [https://feed.yeshwanth.net](https://feed.yeshwanth.net) via an automated **GitHub Actions** pipeline:

1. **Quality Gate (`build-and-test`):** Validates `site.webmanifest` and `.well-known/ard.json`, runs zero-warning ESLint, executes Jest tests, compiles the Next.js production bundle, and runs a Trivy filesystem security scan.
2. **Production Deploy & Audit (`deploy-and-audit`):** On merges to `main`, pulls production environment variables from Vercel, deploys prebuilt artifacts via Vercel CLI, and runs automated **Lighthouse CI** audits against `https://feed.yeshwanth.net/`.

---

## 👤 Author

**V Yeshwanth Krishna**  
Engineering Focus: Modular Architecture & Automated QA  
- Portfolio: [https://yeshwanth.net](https://yeshwanth.net)  
- GitHub: [@Yeshwanth-kr](https://github.com/Yeshwanth-kr)  
- LinkedIn: [linkedin.com/in/yeshwanth-kr](https://linkedin.com/in/yeshwanth-kr)