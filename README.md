# Yunify HR and IT Solutions Private Limited

**Tagline:** Empowering Growth · Talent · Technology

Official corporate website and Admin Dashboard built with a separated **React + Vite + Tailwind CSS + Three.js** frontend and **Node.js + Express.js + MongoDB + Mongoose** backend.

## Project Structure

```text
yunify_hr/
├── frontend/          # Independent React + Vite + Tailwind CSS + Three.js application
│   ├── public/        # Static assets (company logo, favicon)
│   ├── src/           # React components, pages, 3D scenes, API client
│   ├── package.json
│   └── vite.config.js
├── backend/           # Independent Express.js + Mongoose REST API
│   ├── config/        # Environment loader and MongoDB connection
│   ├── controllers/   # Route controllers & shared CRUD logic
│   ├── middleware/    # JWT authentication, validation, error handling
│   ├── models/        # Mongoose schemas (Admin, Service, Client, Inquiry, VisionPillar)
│   ├── routes/        # Modular /api routes
│   ├── seed/          # Core services and env-configured admin bootstrap
│   ├── app.js         # Express application setup
│   ├── server.js      # HTTP server entry point
│   ├── package.json
│   └── .env.example
├── README.md
└── .gitignore
```

## Backend Setup (`backend/`)

1. Navigate into `backend/`:
   ```bash
   cd backend
   ```
2. Copy `.env.example` to `.env` and configure `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. Install dependencies and run the seed script:
   ```bash
   npm install
   npm run seed
   ```
4. Start the API server:
   ```bash
   npm run dev
   ```

## Frontend Setup (`frontend/`)

1. Navigate into `frontend/`:
   ```bash
   cd frontend
   ```
2. Optional: Place your official company logo file at `frontend/public/yunify-logo.png` (the site automatically displays it in the header, footer, and admin login).
3. Install dependencies and start the Vite development server:
   ```bash
   npm install
   npm run dev
   ```

## Backend REST API Endpoints

- `GET /api/health` — API and database status
- `POST /api/auth/login` — Admin authentication (JWT)
- `GET /api/auth/me` — Current authenticated admin *(Protected)*
- `PATCH /api/auth/change-password` — Update admin password *(Protected)*
- `GET /api/services`, `GET /api/services/slug/:slug` — Public active services
- `GET /api/services/admin/all`, `POST /api/services`, `PUT /api/services/:id`, `DELETE /api/services/:id` *(Protected)*
- `GET /api/clients` — Public active clients & testimonials
- `GET /api/clients/admin/all`, `POST /api/clients`, `PUT /api/clients/:id`, `DELETE /api/clients/:id` *(Protected)*
- `POST /api/inquiries` — Public Contact Us inquiry submission
- `GET /api/inquiries/admin/all`, `PATCH /api/inquiries/:id`, `DELETE /api/inquiries/:id` *(Protected)*
- `GET /api/vision` — Public vision/mission/value/roadmap pillars
- `GET /api/vision/admin/all`, `POST /api/vision`, `PUT /api/vision/:id`, `DELETE /api/vision/:id` *(Protected)*
- `GET /api/dashboard/summary` — Live MongoDB counts and recent inquiries *(Protected)*
