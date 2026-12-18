# Kitty Seguros — Web Platform (Frontend)

Modern web application for managing insurance policies, client onboarding, digital contract signing, claims/reimbursements, payment history, and PDF reporting.

**Live Demo:** [proyecto-modelamiento-front-end.vercel.app](https://proyecto-modelamiento-front-end.vercel.app)  
**Backend API:** [aaronreinoso/Proyecto-Modelamiento](https://github.com/aaronreinoso/Proyecto-Modelamiento)

## Key Features

- **Role-Based Dashboards & Access Control:** Dedicated flows for administrators and clients (`DashboardCliente`, `AccesoDenegado`).
- **Policy Contracting & Digital Signatures:** End-to-end policy enrollment (`ContratarSeguro`) with canvas-based digital signature capture (`react-signature-canvas`) and downloadable PDF contracts (`ContratoPDF`).
- **Claims & Reimbursements:** Reimbursement request workflow with validated PDF document uploads to Cloudinary (`GestionReembolso`, `GestionHistorialReembolsos`).
- **Payments & Reporting:** Payment tracking (`GestionHistorialPago`) and client/admin PDF report generation (`GenerarReportes`, `ReportePDF`) via `@react-pdf/renderer`.
- **Catalog & User Management:** CRUD interfaces for insurance products, clients, and platform users.

## Project Structure

```text
src/
├── components/   # Reusable UI components, tables, forms, and PDF uploader
├── config/       # Axios HTTP client configuration
├── screens/      # Feature screens (Auth, Dashboards, Policies, Claims, Payments, PDFs)
├── theme/        # Chakra UI theme customization
└── assets/       # Static visual assets
```

## Tech Stack

- **Framework:** React 19, TypeScript 5.8, Vite 6
- **UI & Motion:** Chakra UI v3, Framer Motion, React Icons
- **Routing & HTTP:** React Router v7, Axios
- **Documents & Media:** `@react-pdf/renderer`, `react-signature-canvas`, Cloudinary
- **Deployment:** Vercel

## Getting Started

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000
```

### Run Locally

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run build    # TypeScript check + production Vite build
npm run lint     # ESLint check
npm run preview  # Preview production build locally
```
