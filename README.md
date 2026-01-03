# 📊 ProjectsDashboard - Production-Ready React + Zustand

A **performance-optimized** React dashboard for **interview preparation** and **production applications**.

## ✨ Project Overview

Modern dashboard consuming JSONPlaceholder API with:

✅Real-time search (debounced 300ms)
✅ Status filtering (Active/In Progress/Completed/On Hold)
✅ Sorting (Name/Status/Updated Date)
✅ Loading/Error/Empty states
✅ Zero re-renders (selective Zustand selectors)
✅ Mobile-first responsive design
✅ Production UX patterns


## 🛠 Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | React 18.3 + Vite 5 | Fast HMR, 3KB bundle |
| **State** | Zustand 5.0 | Global, persisted, DevTools |
| **Styling** | Tailwind CSS 3.4 | Utility-first, responsive |
| **API** | Native `fetch()` | JSONPlaceholder mock API |
| **Performance** | `React.memo` + `useMemo` | Zero unnecessary renders |

## 🎯 Why This Architecture?


## 🚀 Quick Start

```bash
# Clone & Install
npm install

# Development  
npm run dev      # http://localhost:3000

# Production Build
npm run build    # dist/ folder

# Lint & Preview
npm run lint
npm run preview


projects-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Pure UI components
│   │   ├── ProjectCard.jsx  # Memoized card
│   │   ├── LoadingSpinner.jsx
│   │   ├── ErrorState.jsx
│   │   └── EmptyState.jsx
│   ├── store/              # Global Zustand state
│   │   └── projectsStore.js # Selective selectors
│   ├── styles/             # Tailwind + custom CSS
│   │   └── globals.css
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md

✅ Redux DevTools integration (store debugging)
✅ State persistence (survives page refresh)
✅ Error boundaries ready (production safe)
✅ ARIA labels (screen reader friendly)
✅ Semantic HTML (SEO optimized)
✅ Mobile-first CSS Grid
✅ Tailwind purge (zero unused CSS)
