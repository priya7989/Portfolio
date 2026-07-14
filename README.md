# NEON-CYBER // MERN Stack Developer Portfolio

A production-ready, highly aesthetic, dark and futuristic developer portfolio built on the MERN (MongoDB, Express, React, Node.js) stack. Equipped with scanline CRT visuals, neon cybernetic color schemes, responsive navigation, custom pointer rings, dynamic canvas particle networks, and robust database controllers.

![System Core Status](https://img.shields.io/badge/System-Operational-success?style=for-the-badge&logo=opsgenie&logoColor=white)
![Stack React 19](https://img.shields.io/badge/Frontend-React%2019-cyan?style=for-the-badge&logo=react&logoColor=cyan)
![Stack Express](https://img.shields.io/badge/Backend-Express.js-magenta?style=for-the-badge&logo=express&logoColor=magenta)
![Stack MongoDB](https://img.shields.io/badge/Database-MongoDB-green?style=for-the-badge&logo=mongodb&logoColor=green)
![Animations](https://img.shields.io/badge/FX-Framer%20Motion-purple?style=for-the-badge&logo=framer&logoColor=purple)

---

## 🖥️ Screen Mockups & Visuals
*(Screenshots Placeholder)*
- **Hero Grid View**: Neon titles and glitch FX headers.
- **Timeline**: Vertical chronological timeline matching viewport intersection points.
- **Projects Cluster**: Interactive project layout fetched directly from the database vault.

---

## 🛠️ Tech Stack Core
- **Frontend**: React 19, React Router v6, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.js API, CORS, Helmet security.
- **Database**: MongoDB & Mongoose ODM.
- **SMTP uplinks**: Nodemailer.

---

## 📁 System Folder Structure
```
portfolio/
├── client/                     # React frontend (Vite)
│   ├── public/
│   │   ├── resume.pdf          # Resume document
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/         # Modular layout segments
│   │   ├── pages/              # Main single scroll view page
│   │   ├── hooks/              # Scroll visibility intersection hooks
│   │   ├── App.jsx             # Booting loading sequencer & cursor follower
│   │   ├── index.css           # Custom glitch keyframe styling & scanlines
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                     # Express REST API
│   ├── controllers/            # Controller route handlers
│   ├── middleware/             # Global error response handler
│   ├── models/                 # Mongoose schema models
│   ├── routes/                 # Express API routes
│   ├── index.js                # Server entry point
│   └── seed.js                 # Local DB seeding script
├── .env.example                # Template configuration
└── package.json                # Root concurrently setup
```

---

## ⚡ Setup & Installation

### Prerequisite Checklist
- **Node.js**: v18+ recommended.
- **MongoDB**: Local server instance running on port `27017` (Optional: If MongoDB is offline, the backend server automatically initiates local backup data matrices).

### Step 1: Clone & Configure Variables
1. Create a `.env` file in the root workspace using `.env.example` as a template:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
EMAIL_USER=your_gmail_app_account@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_TO=target_inbox_recipient@gmail.com
CLIENT_URL=http://localhost:5173
```

2. Create a `.env` file in the `client` directory (using `client/.env.example` as a template) for client-side EmailJS parameters:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Step 2: Install All Dependencies
Execute the install macro from the root folder:
```bash
npm run install-all
```

### Step 3: Populate Mock Data (Seeding)
Seed sample projects and certificates into the database:
```bash
node server/seed.js
```
*(If MongoDB is offline, this script prints a warning and exits cleanly).*

### Step 4: Run Development Clusters
Launch both backend and frontend environments concurrently:
```bash
npm run dev
```
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Frontend App**: [http://localhost:5173](http://localhost:5173)

---

## 🔌 API Route Map
- **GET** `/api/projects` - Retrieves all stored projects (automatic offline fallback).
- **POST** `/api/projects` - Inserts a new project.
- **GET** `/api/certificates` - Retrieves all verified certificates.
- **POST** `/api/contact` - Submits a contact inquiry form. Saves to DB (or local file fallback) and alerts via SMTP.
- **GET** `/api/health` - Performs status heartbeat diagnostic check.
