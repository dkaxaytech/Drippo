# DRIPPO Admin Dashboard

**Fashion OS — Super Admin Console**

## Live demo (GitHub Pages)

After the Actions workflow runs with Pages enabled:

**https://dkaxaytech.github.io/Drippo/**

Demo login: `admin@drippo.com` / `drippo123`

Professional project documentation for GitHub and client handover.  
This document is based on the current codebase only. Items that do not exist yet are marked explicitly.

| Item | Value |
|------|--------|
| Product name | DRIPPO |
| Tagline | Fashion OS |
| App title | DRIPPO Admin |
| Package | `drippo-dashboard` |
| Version | `0.0.0` |
| Repo type | Frontend SPA (Vite + React) |
| Data layer | Local mock modules (no live backend/API/database) |

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [System Architecture](#2-system-architecture)
3. [Technology Stack](#3-technology-stack)
4. [Folder Structure](#4-folder-structure)
5. [Application Flow](#5-application-flow)
6. [Authentication Flow](#6-authentication-flow)
7. [Dashboard Modules](#7-dashboard-modules)
8. [Frontend Flow](#8-frontend-flow)
9. [Backend Flow](#9-backend-flow)
10. [Database Design](#10-database-design)
11. [API Documentation](#11-api-documentation)
12. [User Journey](#12-user-journey)
13. [Security](#13-security)
14. [Performance](#14-performance)
15. [Future Enhancements](#15-future-enhancements)
16. [Installation Guide](#16-installation-guide)
17. [Deployment Guide](#17-deployment-guide)
18. [Developer Guide](#18-developer-guide)
19. [Complete Flow Diagrams](#19-complete-flow-diagrams)
20. [Summary](#20-summary)

---

## 1. Project Overview

### Purpose of the application

DRIPPO Admin is a **Super Admin console** for a fashion / try-at-door commerce operations platform. It gives administrators a single UI to monitor hubs, partners, products, deliveries, support, analytics, finance, and platform settings.

The product positioning in the UI is: *run fashion commerce end-to-end — hubs, partners, deliveries, and payouts from one dashboard.*

### Business problem it solves

Fashion try-on / doorstep commerce involves many moving parts (hubs, partner shops, inventory, delivery boys, returns, payouts, support). Without a central ops console, teams struggle to:

- See live operational health (orders, delays, returns)
- Manage partner and product operations
- Track delivery and doorstep-try sessions
- Review finance/payout posture
- Configure rules, notifications, security, and AI features

This dashboard UI addresses that **ops visibility and control** need.

### Key objectives

| Objective | Current status |
|-----------|----------------|
| Provide a polished Super Admin UX for fashion ops | Implemented (UI) |
| Consolidate monitoring of hubs, partners, products, delivery, finance, support | Implemented as module pages with mock data |
| Secure role-based access for admins | Demo client-side auth only (not production auth) |
| Live APIs and persistent data | **Not implemented** |
| Production backend / database | **Not implemented** |

### Current project reality (important)

This repository is a **frontend-only SPA**. Screens render from TypeScript mock modules under `src/lib/mock/`. There is:

- No HTTP API client (`fetch` / axios / Supabase / Firebase)
- No backend server package
- No database / ORM / schema migrations
- No JWT, cookies, or server session

Treat this codebase as a **high-fidelity product UI / prototype** ready to be wired to a real backend.

---

## 2. System Architecture

### Overall architecture (current)

```mermaid
flowchart TB
  subgraph Browser["Browser Client"]
    UI["React 19 UI<br/>Pages + Components"]
    Router["React Router 7"]
    Auth["auth.ts<br/>localStorage flag"]
    Mock["lib/mock/*<br/>In-memory datasets"]
    UI --> Router
    Router --> Auth
    UI --> Mock
  end

  User["Super Admin User"] --> UI

  Backend["Backend API"]:::missing
  DB["Database"]:::missing
  UI -.->|not connected| Backend
  Backend -.->|not connected| DB

  classDef missing fill:#fef3c7,stroke:#d97706,color:#92400e
```

### Frontend architecture

```mermaid
flowchart LR
  HTML["index.html"] --> Main["main.tsx"]
  Main --> App["App.tsx"]
  App --> RP["RouterProvider"]
  RP --> Routes["routes/index.tsx"]

  Routes --> Login["/login<br/>LoginPage"]
  Routes --> Guard["RequireAuth"]
  Guard --> Layout["AppLayout"]
  Layout --> Sidebar["Sidebar + Header"]
  Layout --> Outlet["Page Outlet"]
  Outlet --> Pages["pages/*"]
  Pages --> Feature["components/{module}/*"]
  Pages --> Mock["lib/mock/*"]
  Feature --> UI["components/ui/*"]
```

**Shell composition**

- `SidebarProvider` — collapse + mobile drawer state
- `Sidebar` / `MobileSidebar` — main navigation
- `Header` — page title, search UI, clock, Quick Actions, notifications badge, profile menu
- `<Outlet />` — active page content

### Backend architecture

**Not present in this repository.**

There is no Node/Express/Nest/Fastify server, no serverless functions, and no BFF layer.

### Database architecture

**Not present in this repository.**

No SQL/NoSQL database, migrations, or ORM.

### API flow

**Current:** UI components import mock constants/arrays directly from `src/lib/mock/*.ts`.

```mermaid
sequenceDiagram
  participant U as User
  participant P as Page Component
  participant M as lib/mock module

  U->>P: Navigate to module
  P->>M: Import static mock data
  M-->>P: Typed arrays / objects
  P-->>U: Render cards, charts, tables
```

**Target (not implemented):** Page → API client → Backend → Database.

---

## 3. Technology Stack

### Frontend

| Concern | Technology | Version / notes |
|---------|------------|-----------------|
| Framework | React | `^19.2.7` |
| Language | TypeScript | `~6.0.2` |
| Build tool | Vite | `^8.1.1` |
| UI primitives | Radix UI (+ shadcn-style wrappers) | Avatar, Dropdown, Label, Select, Separator, Slot, Switch |
| Component system | shadcn/ui “new-york” style | Configured via `components.json` |
| Styling | Tailwind CSS v4 + `tailwindcss-animate` | Via `@tailwindcss/vite` |
| Class utilities | `clsx`, `tailwind-merge`, `class-variance-authority` | Used in `lib/utils.ts` |
| State management | React local state + one Context | No Redux / Zustand / React Query |
| Routing | `react-router-dom` | `^7.18.1` (`createBrowserRouter`) |
| Charts | Recharts | `^3.9.2` |
| Tables | TanStack Table | `@tanstack/react-table` `^8.21.3` |
| Icons | Lucide React | `^1.24.0` |
| Lint | Oxlint | `^1.71.0` |

### Backend

| Concern | Status |
|---------|--------|
| Runtime | **Not implemented** |
| Framework | **Not implemented** |
| Authentication (server) | **Not implemented** (client demo only) |
| Validation (server) | **Not implemented** |
| File upload | **Not implemented** |
| API | **Not implemented** |

### Database

| Concern | Status |
|---------|--------|
| Database | **Not implemented** |
| ORM | **Not implemented** |
| Schema | **Not implemented** (see proposed model in §10) |

### Deployment

| Concern | Status |
|---------|--------|
| Frontend hosting | **No deploy config in repo** (Vite static `dist/` can be hosted anywhere) |
| Backend hosting | N/A (no backend) |
| Database hosting | N/A (no database) |
| CI/CD | **None** (no `.github/workflows`, Docker, Vercel/Netlify configs) |

---

## 4. Folder Structure

```
Drippo/                          # Workspace root (design assets + app)
├── drippo-dashboard/            # Application codebase
│   ├── public/                  # Static assets (favicon, icons)
│   ├── dist/                    # Production build output (generated)
│   ├── src/
│   │   ├── assets/              # Static/imported assets
│   │   ├── components/
│   │   │   ├── analytics/       # Analytics feature UI
│   │   │   ├── auth/            # RequireAuth guard
│   │   │   ├── dashboard/       # Dashboard widgets
│   │   │   ├── data-table/      # Reusable TanStack table shell
│   │   │   ├── delivery/        # Delivery feature UI
│   │   │   ├── finance/         # Finance feature UI
│   │   │   ├── layout/          # App shell (sidebar, header, provider)
│   │   │   ├── live-hub-map/    # Live hub feature UI
│   │   │   ├── partnerships/    # Partnerships feature UI
│   │   │   ├── products/        # Products feature UI
│   │   │   ├── settings/        # Settings panels
│   │   │   ├── support/         # Support center UI
│   │   │   └── ui/              # Shared design-system primitives
│   │   ├── hooks/               # Shared hooks (e.g. use-media-query)
│   │   ├── lib/
│   │   │   ├── auth.ts          # Demo login + localStorage session flag
│   │   │   ├── constants.ts     # APP_NAME, ROUTES
│   │   │   ├── navigation.ts    # Sidebar nav items
│   │   │   ├── tokens.ts        # Design token mirror
│   │   │   ├── utils.ts         # cn() helper
│   │   │   └── mock/            # All module datasets (no network)
│   │   ├── pages/               # Route-level page components
│   │   ├── routes/index.tsx     # Router definition
│   │   ├── types/               # Shared TS types (if any)
│   │   ├── App.tsx              # Root app (RouterProvider)
│   │   ├── main.tsx             # ReactDOM entry
│   │   └── index.css            # Global styles + CSS variables
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts           # Vite + React + Tailwind + @ alias
│   ├── components.json          # shadcn config
│   ├── tsconfig*.json
│   └── .oxlintrc.json
└── *.png / *.docx               # Design references (outside app package)
```

### Important files

| File | Role |
|------|------|
| `src/main.tsx` | Bootstraps React root |
| `src/App.tsx` | Mounts router |
| `src/routes/index.tsx` | All routes |
| `src/lib/auth.ts` | Demo credentials + session flag |
| `src/lib/navigation.ts` | Sidebar menu source of truth |
| `src/lib/constants.ts` | Route path constants |
| `src/components/layout/app-layout.tsx` | Authenticated shell |
| `src/components/auth/require-auth.tsx` | Redirects unauthenticated users to `/login` |
| `src/lib/mock/*` | Module data currently driving the UI |

---

## 5. Application Flow

### Current end-to-end flow

```text
Login (demo credentials)
  ↓
RequireAuth checks localStorage `drippo.auth`
  ↓
AppLayout (Sidebar + Header)
  ↓
Sidebar Navigation → Page route
  ↓
Page imports mock data from lib/mock/*
  ↓
Feature components render cards / charts / tables / panels
  ↓
Local UI interactions (tabs, toggles, form fields) via React useState
  ↓
NO API calls
  ↓
NO database writes
```

### Intended production flow (target — not built)

```text
Login
  ↓
Auth API issues session/JWT
  ↓
Dashboard loads metrics via API
  ↓
Module screens perform CRUD via API
  ↓
Backend services validate + persist
  ↓
Database
```

### CRUD status by area

| Operation | Current behavior |
|-----------|------------------|
| Create | Mostly UI-only / disabled placeholders (no persistence) |
| Read | From mock modules |
| Update | Some local React state (e.g. toggles, profile fields) — **not persisted** |
| Delete | Not wired to a data store |

---

## 6. Authentication Flow

### Implementation location

- `src/lib/auth.ts`
- `src/pages/login/index.tsx`
- `src/components/auth/require-auth.tsx`
- Logout handler in `src/components/layout/header.tsx`

### Demo credentials

| Field | Value |
|-------|--------|
| Email | `admin@drippo.com` |
| Password | `drippo123` |

### Login process

1. User opens `/login`.
2. Form submit calls `signIn(email, password)`.
3. Credentials are compared **client-side** to hardcoded demo values.
4. On success, `localStorage.setItem('drippo.auth', 'true')`.
5. Router navigates to previous location (`state.from`) or dashboard `/`.
6. Artificial `450ms` delay simulates request latency (UI only).

### Session handling

| Topic | Reality |
|-------|---------|
| Session type | Boolean flag in `localStorage` |
| JWT | **Not used** |
| HTTP cookies | **Not used** |
| Server session | **Not used** |
| Token refresh | **Not used** |
| Remember me checkbox | Present in UI; **not wired** into persistence logic |
| Forgot password | Button present; **no handler** |

### Protected routes

`RequireAuth` wraps the `/` layout tree. If `isAuthenticated()` is false, user is redirected to `/login` with `state.from` preserved.

Public route: `/login`  
Protected routes: everything under the authenticated layout.

### Logout

Header profile menu → **Sign out** → `signOut()` removes `drippo.auth` → navigate to `/login`.

```mermaid
flowchart TD
  A[Visit any protected URL] --> B{localStorage drippo.auth == true?}
  B -->|No| C[/login]
  C --> D[Submit email/password]
  D --> E{Matches DEMO_CREDENTIALS?}
  E -->|No| F[Show error]
  E -->|Yes| G[Set drippo.auth = true]
  G --> H[Navigate to dashboard/module]
  B -->|Yes| H
  H --> I[Use app]
  I --> J[Sign out]
  J --> K[Remove drippo.auth]
  K --> C
```

> **Security note:** This auth model is for demos only. Anyone can set `localStorage` manually. Do not ship this as production authentication.

---

## 7. Dashboard Modules

Sidebar source: `src/lib/navigation.ts`.

> **Known gap:** “App Preview & Content” links to `/app-preview`, but **no route and no page** are registered in `src/routes/index.tsx`.

### 7.1 Dashboard Overview (`/`)

| Item | Detail |
|------|--------|
| Purpose | Ops snapshot: KPIs, live alert, quick stats, revenue trend, top shops/products |
| Key components | `MetricCard`, `LiveAlertBanner`, `QuickStats`, `RevenueTrendChart`, `TopShops`, `TopProducts` |
| Data source | `src/lib/mock/dashboard.ts` |
| API | None |
| Database tables | None |
| Workflow | Open app → view KPI pills → scan live alert → inspect charts/lists |

### 7.2 Live Hub Map (`/live-hub-map`)

| Item | Detail |
|------|--------|
| Purpose | Hub performance view (metrics, charts, timeline/audit) |
| Key components | Hub header/tabs, metric cards, order/categories/weekly charts, activity + audit panels |
| Data source | `src/lib/mock/live-hub.ts` |
| API / DB | None |
| Workflow | Select hub context (UI) → review metrics → scan activity |

### 7.3 Partnership Management (`/partnerships`)

| Item | Detail |
|------|--------|
| Purpose | Partner health, trends, activity, support history |
| Key components | Partner header/tabs, metrics, trend chart, info card, timelines |
| Data source | `src/lib/mock/partnerships.ts` |
| API / DB | None |

### 7.4 Product Management (`/products`)

| Item | Detail |
|------|--------|
| Purpose | Catalog/ops view: metrics, sales, stock-by-hub, recent orders |
| Key components | Product header/tabs, metrics, summary, sales + stock charts, recent orders |
| Data source | `src/lib/mock/products.ts` |
| API / DB | None |

### 7.5 Delivery Management (`/delivery`)

| Item | Detail |
|------|--------|
| Purpose | Delivery ops overview + decorative “live location” illustration |
| Key components | Delivery header/tabs, metrics, SVG/CSS map panel (not a map SDK), details/timeline |
| Data source | `src/lib/mock/delivery.ts` |
| API / DB | None |
| Note | Map is **decorative**, not Leaflet/Mapbox/Google Maps |

### 7.6 App Preview & Content (`/app-preview`)

| Item | Detail |
|------|--------|
| Purpose | Intended mobile app content preview management |
| Status | **Nav item only — page/route missing** |
| API / DB | N/A |

### 7.7 Support Center (`/support`)

| Item | Detail |
|------|--------|
| Purpose | Ticket-style workspace: conversation, timeline, customer info, audit |
| Key components | Support header + tabbed panels |
| Data source | `src/lib/mock/support.ts` |
| API / DB | None |
| Workflow | Open ticket view → switch tabs → review conversation/history |

### 7.8 Analytics & Reports (`/analytics`)

| Item | Detail |
|------|--------|
| Purpose | Reporting surfaces, charts, demand heatmap, export UI affordances |
| Key components | Analytics metrics, reports panel (tabs/charts/export buttons), demand heatmap |
| Data source | `src/lib/mock/analytics.ts` |
| API / DB | None |
| Note | Export buttons are UI; no real export pipeline |

### 7.9 Finance & Payouts (`/finance`)

| Item | Detail |
|------|--------|
| Purpose | Finance KPIs, hub finance chart, profit banner, reports, transactions list |
| Key components | Finance metric cards, hub chart, profit banner, reports card, recent transactions table |
| Data source | `src/lib/mock/finance.ts` |
| API / DB | None |

### 7.10 Settings (`/settings`)

| Item | Detail |
|------|--------|
| Purpose | Platform configuration sections |
| Key components | `SettingsSidebar` + panels (`TeamRoles`, `DeliveryRules`, `ReturnRules`, `Notifications`, `Security`, `AuditLogs`, `AiSettings`) |
| Data source | `src/lib/mock/settings.ts` |
| API / DB | None |
| Placeholders | **Permissions** and **Branding** show “coming soon” placeholder copy |

Settings sections:

| Section | Status in code |
|---------|----------------|
| Team & Roles | Implemented panel |
| Permissions | Placeholder |
| Delivery Rules | Implemented panel |
| Return Rules | Implemented panel |
| Notifications | Implemented panel |
| Branding | Placeholder |
| Security | Implemented panel |
| Audit Logs | Implemented panel |
| AI Settings | Implemented panel |

### Routes outside main sidebar

| Path | Page | Notes |
|------|------|-------|
| `/profile` | ProfilePage | Local form state; hardcoded defaults |
| `/users` | UsersPage | TanStack table over `mock/users.ts` (template-like roles: teacher/reviewer) |
| `/submissions` | SubmissionsPage | Placeholder page |
| `/theme` | ThemePage | Theme/design playground |
| `/components` | ComponentsPage | Component gallery |

---

## 8. Frontend Flow

### Entry chain

`index.html` → `src/main.tsx` → `App.tsx` → `RouterProvider` → `src/routes/index.tsx`

### Pages

Route-level components live in `src/pages/<module>/index.tsx` and compose feature folders.

### Reusable components

| Layer | Location | Examples |
|-------|----------|----------|
| Design system | `components/ui` | Button, Input, Card, Badge, Table, Select, Switch, Avatar, Dropdown |
| App shell | `components/layout` | Sidebar, Header, AppLayout, SidebarProvider |
| Shared table | `components/data-table` | DataTable, toolbar, pagination, column header |
| Auth | `components/auth` | RequireAuth |
| Features | `components/<module>` | Metric cards, charts, panels |

### Hooks

| Hook | Purpose |
|------|---------|
| `use-media-query` | Responsive breakpoint helper used by shell behavior |

Header also uses a local `useLiveClock` for the live clock display.

### Context

| Context | Purpose |
|---------|---------|
| `SidebarProvider` | `collapsed`, `mobileOpen`, breakpoint helpers (`isMobile`, `isTablet`) |

No global user/auth React Context. Auth is read via functions from `lib/auth.ts`.

### State management approach

- **Server/remote state:** none (mocks imported statically)
- **UI state:** `useState` inside pages/components (tabs, toggles, forms)
- **Auth state:** `localStorage` flag
- **No** Redux, Zustand, Jotai, or TanStack Query

---

## 9. Backend Flow

### Current status

**There is no backend in this repository.**

The following layers do not exist and therefore have no routes/controllers/services:

| Layer | Status |
|-------|--------|
| Routes | N/A |
| Controllers | N/A |
| Services | N/A |
| Middleware | N/A |
| Validation | N/A (client form checks only on login) |
| Error handling | UI-level messages only (e.g. invalid login) |

### Recommended target backend shape (guidance only)

When introducing a backend, a conventional split is:

```text
Client → API Gateway / Nest|Express → Auth Middleware → Controllers
        → Services → Repositories/ORM → Database
```

That architecture is **not present today**.

---

## 10. Database Design

### Current status

**No database is connected.** Persistence is not implemented.

### Proposed domain model (derived from UI/mocks — for future build)

> This ER diagram is a **handover proposal inferred from mock shapes**, not an implemented schema.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ SUPPORT_TICKETS : handles
  ROLES ||--o{ USERS : assigns
  PARTNERS ||--o{ PRODUCTS : lists
  PARTNERS ||--o{ ORDERS : fulfills
  HUBS ||--o{ ORDERS : serves
  HUBS ||--o{ STOCK : holds
  PRODUCTS ||--o{ STOCK : stored_as
  PRODUCTS ||--o{ ORDER_ITEMS : appears_in
  ORDERS ||--|{ ORDER_ITEMS : contains
  ORDERS ||--o| DELIVERIES : dispatched_as
  ORDERS ||--o{ RETURNS : may_have
  DELIVERIES }o--|| RIDERS : assigned_to
  PARTNERS ||--o{ PAYOUTS : receives
  NOTIFICATION_SETTINGS }o--|| USERS : configured_for

  USERS {
    uuid id PK
    string email
    string password_hash
    string name
    uuid role_id FK
    string status
  }
  ROLES {
    uuid id PK
    string name
    json permissions
  }
  HUBS {
    uuid id PK
    string name
    string location
    string status
  }
  PARTNERS {
    uuid id PK
    string name
    string status
    uuid hub_id FK
  }
  PRODUCTS {
    uuid id PK
    string sku
    string name
    string category
    decimal price
  }
  STOCK {
    uuid id PK
    uuid product_id FK
    uuid hub_id FK
    int quantity
  }
  ORDERS {
    uuid id PK
    uuid partner_id FK
    uuid hub_id FK
    string status
    decimal total
    datetime created_at
  }
  ORDER_ITEMS {
    uuid id PK
    uuid order_id FK
    uuid product_id FK
    int qty
  }
  DELIVERIES {
    uuid id PK
    uuid order_id FK
    uuid rider_id FK
    string status
    datetime eta
  }
  RIDERS {
    uuid id PK
    string name
    string status
  }
  RETURNS {
    uuid id PK
    uuid order_id FK
    string status
    string reason
  }
  SUPPORT_TICKETS {
    uuid id PK
    uuid customer_id FK
    string status
    string subject
  }
  PAYOUTS {
    uuid id PK
    uuid partner_id FK
    decimal amount
    string status
  }
  AUDIT_LOGS {
    uuid id PK
    uuid actor_id FK
    string action
    string detail
    datetime created_at
  }
  NOTIFICATION_SETTINGS {
    uuid id PK
    uuid user_id FK
    string type
    boolean enabled
  }
```

### Tables / PKs / FKs

Until a backend lands, treat all storage as **frontend mock TypeScript modules**, not tables.

---

## 11. API Documentation

### Current status

**No REST/GraphQL endpoints exist.** There is no API request/response contract in code.

| Method | Endpoint | Description | Request | Response |
|--------|----------|-------------|---------|----------|
| — | — | No HTTP API implemented | — | — |

### Logical client “data modules” (local, not HTTP)

| Module file | Consumed by | Nature |
|-------------|-------------|--------|
| `mock/dashboard.ts` | Dashboard | Static KPI/alert/chart datasets |
| `mock/live-hub.ts` | Live Hub Map | Hub metrics/charts/activity |
| `mock/partnerships.ts` | Partnerships | Partner metrics/trends |
| `mock/products.ts` | Products | Product metrics/charts/orders |
| `mock/delivery.ts` | Delivery | Delivery metrics/timeline |
| `mock/support.ts` | Support | Ticket conversation/timeline |
| `mock/analytics.ts` | Analytics | Reports + heatmap datasets |
| `mock/finance.ts` | Finance | Finance KPIs/transactions |
| `mock/settings.ts` | Settings | Roles/rules/notifications/security/AI |
| `mock/users.ts` | Users page | Sample users table |

### Auth helper surface (in-browser only)

| Function | Location | Description |
|----------|----------|-------------|
| `signIn(email, password)` | `lib/auth.ts` | Validates demo credentials; sets localStorage |
| `signOut()` | `lib/auth.ts` | Clears localStorage |
| `isAuthenticated()` | `lib/auth.ts` | Reads localStorage flag |

---

## 12. User Journey

### Logs in

1. Open `/login`.
2. Enter demo email/password (prefilled).
3. Submit → client validation → `drippo.auth` set → land on dashboard (or prior deep link).

### Views Dashboard

1. Authenticated shell loads.
2. Dashboard imports `metricCards`, `liveAlert`, charts, top lists from mocks.
3. User scans KPIs, live alert carousel UI, and charts.

### Creates / Edits / Deletes data

| Action | Current behavior |
|--------|------------------|
| Create | No real create API; some buttons are presentational |
| Edit | Local state only in a few screens (settings toggles, profile fields) |
| Delete | No persistence / confirm-delete data flow |

### Searches / Filters

- Header search input is **UI-only** (no global search wiring).
- Users table uses TanStack Table tooling (sortable/filterable patterns in shared DataTable).
- Module pages largely show curated mock datasets rather than dynamic query filters against a backend.

### Exports

Analytics reports UI includes export affordances; **no download/generation pipeline** is implemented.

---

## 13. Security

| Area | Current state |
|------|---------------|
| Authentication | Demo client check + localStorage flag |
| Authorization | No RBAC enforcement beyond showing an admin UI |
| Input validation | Basic login empty/invalid message; no schema validation library |
| XSS protection | React escapes text by default; no HTML sanitizer pipeline observed |
| SQL injection protection | N/A (no SQL/DB layer) |
| HTTPS | Depends on host when deployed; not configured in repo |
| Environment variables | **None used** (no `.env` / `import.meta.env` in `src`) |
| Secrets | Demo password is hardcoded in source (`DEMO_CREDENTIALS`) — **must be removed for production** |

### Hardening requirements before production

1. Replace localStorage flag with real auth (OIDC / JWT httpOnly cookies).
2. Move credentials out of the client bundle.
3. Enforce RBAC on the server.
4. Add CSRF/XSS policies appropriate to the chosen auth mode.
5. Introduce `.env` for API base URL and public config only.

---

## 14. Performance

| Technique | Status in project |
|-----------|-------------------|
| Code splitting / lazy routes | **Not used** (eager imports in router) |
| Caching (HTTP/CDN/React Query) | **Not used** |
| Virtualization for long lists | **Not used** |
| Pagination | Present in DataTable component patterns |
| Image optimization | Minimal image usage; no image CDN pipeline |
| Charts | Recharts client render from mock arrays |
| Build | Vite production bundle via `npm run build` |

### Practical optimizations available next

- `React.lazy` + `Suspense` per route
- TanStack Query for server cache once APIs exist
- Skeleton loaders already stylistically consistent with a dashboard; wire to async states
- Paginate all large tables via API

---

## 15. Future Enhancements

At least 20 concrete improvements based on gaps in the current codebase:

1. Implement real backend API (REST or tRPC).
2. Introduce PostgreSQL (or equivalent) + ORM (Prisma/Drizzle).
3. Replace demo auth with production identity (Auth.js / Cognito / Auth0 / custom JWT cookies).
4. Implement RBAC aligned with Settings → Team & Roles / Permissions.
5. Build the missing **App Preview & Content** page and route.
6. Complete Settings placeholders (**Permissions**, **Branding**).
7. Wire header global search to cross-entity search API.
8. Make Live Alert a real incident feed with acknowledgement/actions.
9. Replace decorative delivery map with Mapbox/Google Maps + live rider GPS.
10. Persist Settings toggles (notifications, AI features, security policies).
11. Real export pipelines (CSV/PDF) for Analytics & Finance.
12. Add audit log streaming from server events (not static mock).
13. Introduce React Query (or equivalent) for remote state.
14. Route-level lazy loading for bundle size.
15. Add E2E tests (Playwright) for login + critical modules.
16. Add unit tests for auth helpers and pure formatters.
17. Add CI (lint, typecheck, build, test) via GitHub Actions.
18. Environment-based config (`VITE_API_BASE_URL`).
19. Clean leftover Users mock roles (`teacher` / `reviewer`) to DRIPPO domain roles.
20. Multi-tenant hub scoping for Super Admin vs Hub Manager.
21. WebSocket/SSE for live order and delivery status.
22. Image/upload service for partner branding and product media.
23. Accessibility audit (keyboard, focus traps, contrast).
24. i18n for Indian language locales if required by market.
25. Observability (Sentry + structured logging) once backend exists.

---

## 16. Installation Guide

### Prerequisites

- **Node.js** 20+ recommended (compatible with Vite 8)
- **npm** 10+ (repo includes `package-lock.json`)

### Steps

```bash
# 1) Enter app directory
cd drippo-dashboard

# 2) Install dependencies
npm install

# 3) Start development server
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

### Demo login

| Email | Password |
|-------|----------|
| `admin@drippo.com` | `drippo123` |

### Useful scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |

### Environment variables

None required today. No `.env.example` is present because the app does not read env vars.

---

## 17. Deployment Guide

### What you can deploy today

A **static frontend** produced by Vite.

```bash
cd drippo-dashboard
npm ci
npm run build
```

Upload/serve the contents of `dist/` from any static host:

- Cloudflare Pages
- Vercel
- Netlify
- AWS S3 + CloudFront
- Azure Static Web Apps
- Nginx / Apache

### SPA routing note

Because the app uses `createBrowserRouter`, the host must rewrite all unknown paths to `index.html`.

Example Nginx snippet:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Production checklist (before real customers)

1. Remove hardcoded demo credentials from the client.
2. Connect a real auth provider.
3. Point the UI at a real API base URL via env.
4. Enable HTTPS at the edge.
5. Add CI build + smoke tests.
6. Configure CSP and secure cookie flags when auth exists.

### Backend / database deployment

**Not applicable yet** — no backend or database package exists in this repo.

---

## 18. Developer Guide

### How to orient quickly

1. Read `src/lib/constants.ts` and `src/lib/navigation.ts` for IA/routes.
2. Open `src/routes/index.tsx` to see mounted pages.
3. For any screen, start at `src/pages/<module>/index.tsx`, then follow imports into `src/components/<module>/` and `src/lib/mock/<module>.ts`.
4. Shell/layout questions → `src/components/layout/*`.
5. Design-system questions → `src/components/ui/*` + `src/index.css` tokens.

### Conventions

- Path alias: `@/` → `src/`
- Feature UI lives next to the domain folder under `components/`
- Mock data is typed and colocated under `lib/mock/`
- Prefer extending existing card/chart patterns rather than inventing new layout systems

### Adding a new module (frontend)

1. Add route constant in `lib/constants.ts`.
2. Add nav item in `lib/navigation.ts`.
3. Create `pages/<module>/index.tsx`.
4. Register route in `routes/index.tsx`.
5. Add components under `components/<module>/`.
6. Add mock data under `lib/mock/<module>.ts` (until APIs exist).

### Contributing checklist

- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Manual smoke: login → target module → no console errors
- [ ] Keep mock types explicit; avoid `any`
- [ ] Match existing visual language (lime brand `#84cc16`, soft greens, rounded `10px` where already used)

### Known inconsistencies to be aware of

- `/app-preview` nav target has no page.
- Users mock domain still looks like a school template (`teacher` / `reviewer`).
- Settings default active section is currently `'ai-settings'` in `SettingsPage`.
- Remember me / Forgot password are incomplete.

---

## 19. Complete Flow Diagrams

### User flow

```mermaid
flowchart TD
  Start([Open DRIPPO Admin]) --> Login{Authenticated?}
  Login -->|No| LoginPage[Login Page]
  LoginPage --> AuthCheck{Valid demo credentials?}
  AuthCheck -->|No| LoginPage
  AuthCheck -->|Yes| Shell[App Shell]
  Login -->|Yes| Shell
  Shell --> Dash[Dashboard Overview]
  Shell --> Nav[Sidebar Modules]
  Nav --> M1[Live Hub Map]
  Nav --> M2[Partnerships]
  Nav --> M3[Products]
  Nav --> M4[Delivery]
  Nav --> M5[Support]
  Nav --> M6[Analytics]
  Nav --> M7[Finance]
  Nav --> M8[Settings]
  Nav --> Gap[App Preview - missing route]
  Shell --> Profile[Profile / Sign out]
  Profile --> LoginPage
```

### System flow (current)

```mermaid
flowchart LR
  Browser[Browser SPA] --> Router[React Router]
  Router --> Guard[RequireAuth]
  Guard --> Layout[AppLayout]
  Layout --> Page[Module Page]
  Page --> Mock[TypeScript Mock Modules]
  Mock --> Render[Cards / Charts / Tables]
```

### API flow (current vs target)

```mermaid
flowchart TB
  subgraph Current
    P1[Page] --> M1[mock/*.ts]
  end

  subgraph Target["Target - not implemented"]
    P2[Page] --> C[API Client]
    C --> API[Backend API]
    API --> Svc[Services]
    Svc --> Repo[ORM/Repository]
    Repo --> DB[(Database)]
  end
```

### Database flow (target only)

```mermaid
flowchart TD
  Req[HTTP Request] --> AuthZ[AuthN/AuthZ Middleware]
  AuthZ --> Ctrl[Controller]
  Ctrl --> Validate[Schema Validation]
  Validate --> Service[Domain Service]
  Service --> ORM[ORM]
  ORM --> Tables[(Normalized Tables)]
  Tables --> ORM
  ORM --> Service
  Service --> Ctrl
  Ctrl --> JSON[JSON Response]
```

---

## 20. Summary

### Executive summary (one page)

**DRIPPO Admin** is a Vite + React + TypeScript **Super Admin dashboard** for a fashion / doorstep-try commerce operating system branded as **Fashion OS**. It delivers a complete navigation experience across Dashboard, Live Hub Map, Partnerships, Products, Delivery, Support, Analytics, Finance, and Settings, with a polished lime-accent design system built on Tailwind CSS v4, Radix/shadcn UI, Recharts, and TanStack Table.

**Current maturity:** high-fidelity **frontend prototype**. Screens are powered by typed mock datasets. Authentication is a demo email/password check that stores a boolean in `localStorage`. There is **no backend, no database, no real API, no CI/CD config, and no automated tests** in this repository.

**Business value today:** stakeholders can review UX, validate information architecture, and demo end-to-end ops workflows visually.  
**Business value next:** connect the same UI to authenticated APIs and persistent storage so actions (rules, payouts, tickets, content) become real operations.

**Immediate engineering priorities**

1. Build backend + database for the domain entities already modeled in mock UI.
2. Replace demo auth with production-grade authentication and RBAC.
3. Implement the missing App Preview route/page.
4. Wire create/update/delete and export actions to real endpoints.
5. Add CI, environments, and test coverage before production launch.

**Demo access**

- URL (local): Vite default after `npm run dev`
- Email: `admin@drippo.com`
- Password: `drippo123`

**Ownership handover note**

Hand over this README with the `drippo-dashboard` package. Treat `src/lib/mock/*` as the temporary contract for future API responses, and treat architecture sections marked “not implemented” as the roadmap baseline—not as shipped infrastructure.

---

## Appendix A — Registered routes

| Path | Component | Auth |
|------|-----------|------|
| `/login` | `LoginPage` | Public |
| `/` | `DashboardPage` | Protected |
| `/live-hub-map` | `LiveHubMapPage` | Protected |
| `/partnerships` | `PartnershipsPage` | Protected |
| `/products` | `ProductsPage` | Protected |
| `/delivery` | `DeliveryPage` | Protected |
| `/finance` | `FinancePage` | Protected |
| `/analytics` | `AnalyticsPage` | Protected |
| `/support` | `SupportPage` | Protected |
| `/users` | `UsersPage` | Protected |
| `/submissions` | `SubmissionsPage` | Protected |
| `/settings` | `SettingsPage` | Protected |
| `/profile` | `ProfilePage` | Protected |
| `/theme` | `ThemePage` | Protected |
| `/components` | `ComponentsPage` | Protected |
| `/app-preview` | — | **Missing** |

---

## Appendix B — Document control

| Field | Value |
|-------|--------|
| Document type | Project README / Client handover |
| Basis | Source inspection of `drippo-dashboard` |
| Assumption policy | No invented backend/API/database capabilities |
| Last generated | 2026-07-15 |

---

© DRIPPO — Fashion OS Admin Console documentation.
