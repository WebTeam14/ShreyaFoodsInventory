# Shreya Foods Industry - ERP Frontend Demo

A polished, clickable frontend-only demo for **Shreya Foods Industry** covering Inventory Management, Distribution, Employee Management, Attendance, and GPS Tracking simulation.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui style components
- Lucide React icons
- Recharts
- React Router

## Features

- **Role-based access**: CEO, Admin, HR, Branch Head, Warehouse Manager, Distributor, Employee
- **Login screen** with demo role selection + Switch Role / Logout
- **Dashboard**: KPI cards, sales trend, stock charts, branch performance, recent activity
- **Inventory**: Stock by location, low-stock / near-expiry alerts, batch tracking
- **Products**: Catalog with search, add dialog
- **Distribution**: Network overview (Mother Depot → CNF → SSF → Distributor), interactive stock transfers with status workflow (Pending → Approved → Dispatched → In Transit → Received)
- **Responsive** desktop / tablet / mobile layouts
- **Mock data only** – no backend, no real auth, no real GPS/face recognition

## Getting Started

```bash
cd shreya-foods-erp
npm install
npm run dev
```

Open http://localhost:5173

1. Select a demo role on the login screen
2. Explore modules via the sidebar
3. Use the profile menu (top-right) to Switch Role or Logout
4. Try interactive actions (approve/dispatch/receive transfers, filters, search, add product)

## Project Structure

```
src/
  components/     # Layout + UI primitives
  context/        # Auth (role) context with localStorage
  data/           # Shared mock data
  pages/          # All module screens
  lib/            # Utils (cn, formatters)
```

## Notes

This is a **frontend prototype only**. Face verification and GPS are clearly labelled as simulations. All data is mock and lives in component state / localStorage for role.

Prepared following the Lovable AI Frontend Demo Prompt Pack.
