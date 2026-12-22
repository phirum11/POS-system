# Khmer POS System

Bilingual (Khmer and English) Point-of-Sale web application built with React 19, Vite 8, and Tailwind CSS v4. Designed for cafes, restaurants, and retail shops operating in KHR and USD across multiple branches.

## Requirements

- **Node.js**: v20.19+ or v22+ (tested with Node `v26.13.1` and npm `12.2.1`)
- **npm**: v10+ (bundled with Node.js)
- **Browser**: Modern Chromium, Firefox, or Safari with ES module support
- **Environment variables**: None required; all seeded mock data runs locally out of the box

## Tech Stack

| Layer | Package | Version |
| --- | --- | --- |
| UI Framework | `react`, `react-dom` | `^19.3.1` |
| Routing | `react-router-dom` | `^7.18.7` |
| Styling | `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` |
| Icons | `lucide-react` | `^1.82.0` |
| Exchange Rate | `nbc-cambodia-exchange-rate` | `^1.3.32` |
| Build Tool | `vite`, `@vitejs/plugin-react` | `^8.4.0`, `^6.3.0` |
| Linter | `oxlint` | `^1.94.0` |

## Setup

1. Clone the repository and enter the application directory:

```bash
git clone https://github.com/phirum11/POS-system.git
cd POS-system
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Vite serves the app locally at `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build optimized production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across `src/` (`react` and `oxc` plugins) |

## Verify Build

```bash
npm run lint
npm run build
```

## Features & Routes

- **Dashboard (`/`)**: Daily sales summary KPIs, interactive revenue/profit/order chart, low-stock & held-order alerts, and recent receipts.
- **POS Register (`/register`)**: Product grid with 100 seeded items (`src/assets/images/products`), category filters, barcode entry (`F2`), quick search (`F4`), item options, weighted items, held orders, customer picker (`/register/select-customer`), and checkout shortcut (`Enter`).
- **Checkout & Receipts (`/checkout`, `/checkout/receipt/:orderId`)**: `KHQR`, `Cash`, and `Card` payment flows, thermal `80mm` print styles (`@media print`), and receipt text share/copy.
- **Transactions (`/transactions`)**: Status tabs (`All`, `Paid`, `Held`, `Refunded`), date range & branch filters, held-order resume, refunds, and UTF-8 BOM CSV export.
- **Products (`/products`)**: Catalog search, category filters, create/edit dialogs, CSV batch import, CSV export, and pagination.
- **Inventory (`/inventory`)**: Multi-branch stock levels, low-stock inspection, stock receive/adjust/transfer, supplier purchase orders, and pagination.
- **Customers (`/customers`)**: Loyalty customer directory, tier filtering (`Gold`, `Silver`, `Basic`), customer creation, CSV export, and pagination.
- **Reports (`/reports`)**: Date range and branch filtering, interactive charts, payment method share, top products, and CSV report export.
- **Shifts (`/shifts`)**: Open/close cash shifts, cash-in and cash-out tracking, drawer reconciliation, and movement history pagination.
- **Tables & Kitchen (`/tables`, `/kitchen`)**: Paginated table floor plan and live kitchen prep workflow.
- **Settings (`/settings`)**: Bilingual Khmer/English switcher (`src/i18n`), branch switching (`Topbar`), currency settings (default `4,100` KHR per USD), hardware, tax, and role descriptions.

## Project Structure

```text
Khmer-POS/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Product images (100 items) and media
│   ├── components/         # Shared UI primitives (Select, Pagination, Table, Dialog, etc.)
│   ├── config/             # Constants, navigation items, and register shortcuts
│   ├── data/               # Mock branches, products, inventory, customers, transactions, shifts
│   ├── features/           # Domain-specific views, charts, and dialogs
│   ├── hooks/              # useCurrency, useDebounce, useKeyboardShortcuts, useMediaQuery
│   ├── i18n/               # Khmer (km.js) and English (en.js) dictionaries
│   ├── layouts/            # App shell, Sidebar, Topbar
│   ├── pages/              # Route page components
│   ├── router/             # Route definitions and path constants
│   ├── store/              # AppContext, CartContext, ShiftContext
│   ├── styles/             # Tailwind CSS v4 entry, design tokens, font imports, print CSS
│   └── utils/              # CSV import/export, currency/date formatting, class helper
├── .oxlintrc.json          # Oxlint configuration
├── index.html              # Document shell & Google Fonts (Battambang + Inter)
├── package.json            # Dependencies and npm scripts
└── vite.config.js          # Vite + React + Tailwind v4 plugins
```
