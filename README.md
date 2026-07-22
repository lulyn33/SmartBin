<p align="center">
  <img src="https://img.shields.io/badge/SmartBin-Recycling%20Rewards-4CAF50?style=for-the-badge&logo=leaf&logoColor=white" alt="SmartBin Banner"/>
</p>

<h1 align="center">♻️ SmartBin — Smart Waste Management System</h1>

<p align="center">
  A MERN stack application that encourages recycling by rewarding users with points for disposing of recyclable items.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-18.3+-61DAFB?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express-4.18+-000000?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-5.2+-646CFF?style=flat-square&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square"/>
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [User Flow](#-user-flow)
- [Hardware Integration](#-hardware-integration)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌍 Overview

**SmartBin** is a smart waste management platform designed for retail and public spaces. It scans barcodes of recyclable items, verifies disposal using physical sensors, and rewards users with loyalty points — making sustainability engaging and incentivised.

The system is built to run on a **Raspberry Pi** touchscreen kiosk attached to a smart recycling bin, communicating with a cloud-hosted backend.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Barcode Scanning** | Identify products instantly via barcode |
| ✅ **Sensor Verification** | IR/weight sensors confirm item disposal |
| 📱 **Phone Auth** | Users identified by mobile number |
| 🎁 **Points Rewards** | Earn points per material type (Plastic, Glass, Metal, etc.) |
| 📜 **Transaction History** | Full log of disposal events per user |
| 🖥️ **Kiosk UI** | Responsive touch-friendly React interface |
| ☁️ **Cloud Ready** | MongoDB Atlas + Vercel/Render deployment |

---

## 🚀 Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 18.3+ | UI Framework |
| Vite | 5.2+ | Build Tool |
| React Router | 6.22+ | Client-side Routing |
| Axios | 1.6+ | HTTP Client |
| Tabler Icons | 3.1+ | Icon Library |
| Poppins (Google Fonts) | — | Typography |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | 18+ | Runtime |
| Express | 4.18+ | Web Framework |
| Mongoose | 8.0+ | MongoDB ODM |
| CORS | 2.8+ | Cross-origin Support |
| Morgan | 1.10+ | HTTP Logger |
| dotenv | 16.3+ | Environment Variables |

### Database
| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud Database |
| Mongoose | Schema & Validation |

### Hardware (Planned)
- Raspberry Pi 4
- USB Barcode Scanner
- IR / Weight Sensors
- LCD Touch Display

---

## 🏗️ Project Structure

```
SmartBin/
│
├── 📄 README.md                    # Main documentation
├── 📄 LICENSE                      # MIT License
├── 📄 .env.example                 # Environment variable template
├── 📄 .gitignore                   # Git ignore rules
├── 📄 render.yaml                  # Render deployment config
├── 📄 start.sh                     # Startup script
│
├── 📁 client/                      # React Frontend (Vite)
│   ├── 📄 index.html               # HTML entry point
│   ├── 📄 vite.config.js           # Vite configuration
│   ├── 📄 package.json             # Frontend dependencies
│   └── 📁 src/
│       ├── 📄 main.jsx             # React entry point
│       ├── 📄 App.jsx              # Root component & routing
│       ├── 📄 index.css            # Global styles
│       ├── 📁 pages/
│       │   ├── 📄 Home.jsx                 # Welcome / landing
│       │   ├── 📄 BarcodeScanner.jsx       # Barcode input
│       │   ├── 📄 DisposalVerification.jsx # Sensor wait screen
│       │   ├── 📄 PhoneVerification.jsx    # Phone number input
│       │   └── 📄 RewardScreen.jsx         # Points reward display
│       └── 📁 services/
│           └── 📄 api.js           # Axios HTTP client
│
└── 📁 server/                      # Express Backend
    ├── 📄 app.js                   # Server entry point
    ├── 📄 package.json             # Backend dependencies
    ├── 📁 config/
    │   └── 📄 database.js          # MongoDB connection
    ├── 📁 models/
    │   ├── 📄 User.js              # User Mongoose schema
    │   ├── 📄 Product.js           # Product Mongoose schema
    │   └── 📄 Transaction.js       # Transaction Mongoose schema
    ├── 📁 controllers/
    │   ├── 📄 productController.js
    │   ├── 📄 userController.js
    │   ├── 📄 rewardController.js
    │   └── 📄 historyController.js
    ├── 📁 routes/
    │   ├── 📄 productRoutes.js     # /api/products/*
    │   ├── 📄 userRoutes.js        # /api/users/*
    │   ├── 📄 rewardRoutes.js      # /api/rewards/*
    │   └── 📄 historyRoutes.js     # /api/history/*
    └── 📁 utils/
        └── 📄 seedData.js          # Database seeder
```

---

## 🔧 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** or **yarn**
- **MongoDB Atlas** account (free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/Swann-Htet/SmartBin.git
cd SmartBin
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

### 3. Install Client Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` with your MongoDB connection string (see [Environment Variables](#-environment-variables)).

> ⚠️ **Important:** Whitelist your IP address in [MongoDB Atlas](https://cloud.mongodb.com) → **Network Access** before connecting.

### 5. Seed the Database

```bash
cd server
npm run seed
```

This populates your database with:
- **8 sample products** with barcodes
- **3 test users**

**Sample barcodes:**

| Barcode | Product | Material | Points |
|---|---|---|---|
| `885012300001` | Coca-Cola Bottle | Plastic | 10 |
| `885012300002` | Pepsi Can | Metal | 15 |
| `885012300003` | Glass Water Bottle | Glass | 20 |

**Sample phone numbers:**

| Phone | Name |
|---|---|
| `0812345678` | John Doe |
| `0887654321` | Jane Smith |
| `0811111111` | Test User |

### 6. Start the Backend

```bash
cd server
npm run dev
```

Server runs on `http://localhost:5001`

### 7. Start the Frontend

```bash
cd client
npm run dev
```

Frontend runs on `http://localhost:3000`

---

## 🔐 Environment Variables

Create a `.env` file in the project root using `.env.example` as a template:

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/smart-waste-db?retryWrites=true&w=majority&appName=Cluster0

# Server Port
PORT=5001

# Node Environment
NODE_ENV=development
```

> ⚠️ **Never commit your `.env` file.** It is listed in `.gitignore`.

---

## 📡 API Endpoints

### Products
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/products/scan` | Scan product by barcode |
| `GET` | `/api/products` | Get all products |
| `POST` | `/api/products` | Add a new product |

### Users
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/users/verify` | Verify user by phone number |
| `POST` | `/api/users/register` | Register a new user |
| `GET` | `/api/users/:phone` | Get user by phone |

### Rewards
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/rewards` | Award points to a user |

### History
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/history/:phone` | Get transaction history for a user |
| `GET` | `/api/history` | Get all transactions (admin) |

---

## 🎯 User Flow

```
1. 🏠 Home Screen        → Welcome & instructions
2. 📷 Scan Barcode       → Enter or scan product barcode
3. ℹ️  Product Info       → Material type and point value displayed
4. 🗑️  Disposal           → Insert item; sensor verifies disposal
5. 📱 Phone Verification → Enter phone number to identify account
6. 🎁 Reward Screen      → Points earned and new total displayed
```

---

## 🔌 Hardware Integration

The system is designed to run on a **Raspberry Pi 4** kiosk:

```
┌─────────────────────────────────────────┐
│           RASPBERRY PI 4                │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │     Python Control Script       │    │
│  │  - Barcode reading              │    │
│  │  - Sensor monitoring            │    │
│  │  - LCD display control          │    │
│  │  - API communication            │    │
│  └─────────────────────────────────┘    │
│                                         │
│  ┌──────────┐ ┌──────────┐ ┌────────┐  │
│  │  USB     │ │ IR/Weight│ │  LCD   │  │
│  │ Barcode  │ │  Sensor  │ │ Touch  │  │
│  │ Scanner  │ │          │ │Display │  │
│  └──────────┘ └──────────┘ └────────┘  │
└─────────────────────────────────────────┘
          │ Wi-Fi / Ethernet
          ▼
    Express API Server
```

---

## 🚢 Deployment

### Frontend — Vercel

```bash
cd client
npm run build
# Deploy dist/ to Vercel or use `vercel` CLI
```

### Backend — Render / Railway

Set environment variables in the platform dashboard, then deploy from the `server/` directory.

See [`render.yaml`](render.yaml) for Render configuration.

### Backend — Docker (optional)

```bash
docker build -t smartbin-server ./server
docker run -p 5001:5001 --env-file .env smartbin-server
```

---

## 🛡️ Security Notes

> ⚠️ The following hardening steps are recommended before production deployment:

- [ ] Move `.env` server-side only and add to `.gitignore`
- [ ] Add JWT authentication middleware
- [ ] Implement rate limiting (`express-rate-limit`)
- [ ] Add input sanitisation (`express-validator`)
- [ ] Enable HTTPS
- [ ] Set up proper CORS origin whitelist
- [ ] Add `helmet.js` for HTTP security headers
- [ ] Restrict MongoDB Atlas to production IPs only

---

## 🗺️ Roadmap

### ✅ Phase 1 — Current
- [x] Barcode product lookup
- [x] Phone-based user auth
- [x] Points reward system
- [x] Transaction history

### 🎯 Phase 2 — Planned
- [ ] AI image recognition for waste classification
- [ ] Mobile app (React Native)
- [ ] User leaderboard & achievement badges
- [ ] QR code login
- [ ] Email / SMS notifications

### 🚀 Phase 3 — Future
- [ ] Carbon footprint tracking
- [ ] Environmental impact dashboard
- [ ] Third-party loyalty integration
- [ ] Admin analytics dashboard
- [ ] Multi-language support

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/AmazingFeature`
3. **Commit** your changes: `git commit -m 'Add AmazingFeature'`
4. **Push** to the branch: `git push origin feature/AmazingFeature`
5. **Open** a Pull Request

Please ensure your code follows the existing style and includes appropriate documentation.

---

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ for environmental sustainability and recycling awareness.<br/>
  <strong>SmartBin</strong> — Making recycling rewarding, one scan at a time.
</p>
