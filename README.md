# KrishiMart - Full Stack MERN Application

## Project Structure
```
krishimart/
├── backend/          # Express + MongoDB API
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── middleware/   # Auth middleware
│   ├── server.js
│   ├── seed.js       # Sample data seeder
│   └── .env
└── frontend/         # React + Vite + Tailwind
    └── src/
        ├── pages/    # All page components
        ├── components/
        ├── context/  # Auth & Cart context
        └── api/      # Axios instance
```

## Setup & Run

### 1. Seed the Database
```bash
cd backend
node seed.js
```

### 2. Start Backend
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

### 3. Start Frontend
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

## Test Credentials
| Role     | Email                      | Password    |
|----------|----------------------------|-------------|
| Farmer   | farmer@krishimart.com      | password123 |
| Customer | customer@krishimart.com    | password123 |
| Admin    | admin@krishimart.com       | password123 |

## Features
- Firebase Google Auth + Email/Password login
- Role-based access (Customer / Farmer / Admin)
- Product marketplace with filters
- Shopping cart & order placement
- Live order tracking with status pipeline
- Farmer dashboard: add/manage products, pickup schedule
- Admin dashboard: orders, hubs, batches, product approvals
- MongoDB with full CRUD operations
