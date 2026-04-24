# MuduguduConnect 🌿
### Hire locally. Get it done fast.

> MuduguduConnect is a professional platform designed to connect employers in Rwanda with trusted, verified local professionals — from doctors and lawyers to skilled manual workers — all within their neighborhoods.

---

## 🏗️ Project Architecture

The project follows a modern full-stack architecture with a clean separation between the Express backend and the modularized Vanilla JS frontend.

### Frontend (Modular SPA)
Located in `/public`, the frontend has been transitioned from a monolithic file into a modular structure using **ES Modules**:
- **`js/app.js`**: The main entry point. Initializes the app, handles routing, and exposes global helpers.
- **`js/modules/api.js`**: Centralized logic for all fetch requests to the backend (handles JWT headers automatically).
- **`js/modules/auth.js`**: Manages user registration, login, and session persistence.
- **`js/modules/ui.js`**: Contains reusable UI component builders (Worker Cards, Toast notifications, Star ratings).
- **`js/modules/pages/`**: Contains page-specific logic for `home`, `browse`, `profile`, `dashboard`, and `districts`.
- **`js/modules/chatbot.js`**: Intelligent keyword-based matching engine.

### Backend (Express & Sequelize)
Located in `/src`, the backend follows a controller-route-service pattern:
- **`controller/`**: Contains the business logic for Auth, Workers, Bookings, Reviews, and Reports.
- **`routes/`**: Defines the API endpoints.
- **`database/models/`**: Sequelize models for `User`, `Worker`, `Booking`, `Review`, and `Report`.
- **`middleware/`**: Handles authentication protection (`protect`), file uploads (`multer`), and error handling.

---

## ✨ Key Features

- **🛡️ Booking System**: Employers can schedule appointments directly with professionals. Bookings are persisted in the database and manageable via the dashboard.
- **📊 Unified Dashboards**: Role-based dashboards for Employers (to track bookings) and Workers (to manage profile/availability).
- **🤖 Smart Match Chatbot**: An AI-like assistant that extracts intent (job, location, urgency) from natural language in EN, RW, and FR.
- **🆔 KYC & Verification**: Integrated system for worker identity verification and trust score calculations.
- **📱 Mobile-First Design**: A premium, responsive UI built with vanilla CSS and Lucide icons.
- **🌍 Multi-Language Support**: Seamlessly toggle between English, Kinyarwanda, and French.

---

## 🛠️ Setup & Installation

### 1. Prerequisites
- Node.js (v14+)
- MySQL Server

### 2. Configuration
Create a `.env` file in the root directory:
```bash
# Database
DB_NAME=muduguduconnect
DB_USER=root
DB_PASS=your_password

# Server
PORT=3000
JWT_SECRET=your_secret_key
```

### 3. Installation
```bash
# Install dependencies
npm install

# Start development server (using nodemon)
npm run dev
```

---

## 🚀 API Endpoints Summary

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Create a new account |
| `/api/auth/login` | POST | Authenticate and receive JWT |
| `/api/workers` | GET | List workers with filters (job, location, sort) |
| `/api/bookings` | POST | Create a new appointment request |
| `/api/bookings/employer`| GET | List bookings for current employer |

---

## 🎨 Design System
MuduguduConnect uses a curated professional palette:
- **Primary**: Green shades (`#3B6D11` to `#52A873`) reflecting the brand identity.
- **Typography**: DM Sans for body, DM Serif Display for headlines.
- **Aesthetics**: Glassmorphism, subtle micro-animations, and high-contrast typography.
# umuduguduconnect
