# Performance Insights — Demo (Portfolio Recreation)

A frontend-only portfolio demo of an education back-office ("Performance Insights"),
recreating the UI/UX patterns of a real project I built professionally — with
100% original code, a custom green/black theme, and entirely fictional data.

> **This is not the real product.** No proprietary code, business logic, real
> student records, or the actual company logo were used. Everything here —
> components, mock data, and styling — was written from scratch for this
> portfolio piece.

## Why Angular Material instead of Kendo UI for Angular?

The real project uses Telerik's **Kendo UI for Angular**. That library is
commercial — it only offers a **30-day free trial**, with no free/community
tier for components like Grid or Chart. Shipping the actual `@progress/kendo-angular-*`
packages in a permanently public GitHub demo isn't viable: it would either
require a real commercial license or silently break (trial-expired banners)
after 30 days.

Instead, this demo uses:
- **Angular Material** (MIT license) for all UI chrome — sidenav, toolbar, tables,
  cards, dialogs, menus, form fields — styled with a fully custom **green & black**
  Material 3 theme to achieve a similar admin-dashboard look and feel.
- **ng2-charts + Chart.js** (MIT license) for the dashboard's bar and doughnut charts.

## Stack

- Angular 22 (standalone components, no NgModules), TypeScript, SCSS
- Angular Material 22 (M3 theming, `primary: green`, `tertiary: chartreuse`)
- ng2-charts / Chart.js for data visualization
- Client-side only — mock/fictional data, no backend, no persistence

## Features

- **Fake login** (`/login`) — any input is accepted, or use "Continue with demo account". No real authentication.
- **Backoffice shell** — left sidenav with sections below, toolbar with user menu/logout.
- **Overview** — KPI cards + "students by program" bar chart + "service status" doughnut chart + recent services table.
- **Students** — searchable/sortable/paginated table + detail page with recent services.
- **Professionals** — searchable/sortable/paginated table + detail page with assigned services.
- **Services** — session records with type breakdown chips, search, sort, paging.
- **Finance** — scholarship/service-cost KPIs + sortable records table.
- **Programs** — card grid of academic/scholarship/outreach programs with live enrollment counts.
- **User settings** — system users table + "Invite user" dialog (demo only, does not persist).
- **Reports** — static report catalog cards (report generation is not implemented).

## Data

All students, professionals, services, finance records, programs and users are
procedurally generated fictional data (see `src/app/data/mock-data.ts`). No real
names, institutions, or financial figures are represented.

## Running locally

```bash
npm install
npm start      # ng serve
npm run build  # production build
```

Requires Node.js `^22.22.3` (Angular CLI 22 requirement).
