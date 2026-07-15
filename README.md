# Cyprus Student Visa CRM & Website

A production-ready Cyprus Student Visa CRM & Lead Management System with a premium responsive website.

## Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, React Router, Axios
**Backend:** Node.js, Express.js
**Database:** MySQL
**Auth:** JWT + bcrypt

## Project Structure

```
cyprus-visa-crm/
├── backend/
│   ├── config/          # Database, migration, seed
│   ├── controllers/     # Route handlers
│   ├── middleware/       # Auth, validation
│   ├── models/          # (Future)
│   ├── routes/          # API routes
│   ├── services/        # (Future)
│   ├── uploads/         # File uploads
│   ├── utilities/       # Logger, email, sheets, backup
│   ├── .env             # Environment variables
│   └── server.js        # Entry point
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── components/  # Reusable components
│       ├── contexts/     # React contexts
│       ├── hooks/        # Custom hooks
│       ├── pages/        # Page components
│       │   ├── admin/    # Admin dashboard pages
│       │   ├── agent/    # Agent panel pages
│       │   └── website/  # Public website pages
│       ├── services/     # API service
│       ├── App.jsx       # Main app with routes
│       └── main.jsx      # Entry point
└── README.md
```

## Setup

### Prerequisites
- Node.js 18+
- MySQL 8+

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Database Setup

```bash
# Create MySQL database
mysql -u root -e "CREATE DATABASE cyprus_visa_crm"

# Copy and configure environment
cp .env.example .env
# Edit .env with your database credentials

# Run migration
npm run db:migrate

# Seed data
npm run db:seed
```

### 3. Environment Variables

Configure `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=cyprus_visa_crm
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
# ... other variables
```

### 4. Run

```bash
# Backend (terminal 1)
cd backend
npm run dev

# Frontend (terminal 2)
cd frontend
npm run dev
```

### 5. Default Admin

- **Email:** admin@studycyprus.com
- **Password:** admin123

## Features

- Student lead form with validation
- Admin dashboard with charts
- Agent management
- Lead assignment & tracking
- Follow-up system
- Blog CMS
- University management
- Testimonials management
- Contact form
- Google Sheets integration
- Email notifications
- Activity logging
- Database backups
- SEO optimization
- Responsive design

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

### Backend (Render)
- Connect your GitHub repo
- Set environment variables
- Build command: `npm install`
- Start command: `node server.js`

## License

Private - All rights reserved.
