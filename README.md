# Trucky 🚛

> **Digital Freight Marketplace Connecting Factories with Transport Companies**

![Trucky](https://img.shields.io/badge/Trucky-Freight_Marketplace-orange?style=for-the-badge)
![Version](https://img.shields.io/badge/version-0.1.0-blue?style=for-the-badge)
![Progress](https://img.shields.io/badge/progress-30%25-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

---

## Overview

Trucky is a two-sided platform bridging the gap between industries/factories needing trucks/trolleys and transport companies seeking loads. Starting in **Delhi NCR**, scaling to **All India**.

### The Problem

```
┌─────────────────────────────────────────────────────────────────┐
│  🏭 FACTORIES                    │  🚛 TRANSPORT COMPANIES      │
│                                  │                              │
│  • Need trucks but don't have   │  • Have trucks but no loads  │
│  • Manual coordination (calls)  │  • High deadhead miles       │
│  • No price transparency        │  • Payment delays            │
│  • Complex E-Way Bill process   │  • Empty return trips        │
└─────────────────────────────────────────────────────────────────┘
```

### The Solution

```
┌─────────────────────────────────────────────────────────────────┐
│                     🚛 TRUCKY PLATFORM                          │
│                                                                 │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │ Load Posting │───▶│Smart Matching│───▶│   Booking    │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│         │                   │                   │               │
│         ▼                   ▼                   ▼               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │  E-Way Bill  │    │Real-time GPS │    │   Payment    │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

---

## Features

### For Shippers (Factories/Industries)

| Feature | Description |
|---------|-------------|
| 📦 Load Posting | Post load requirements with origin, destination, weight, vehicle type |
| 🔍 Instant Matching | Get matched with available carriers in real-time |
| 📍 Live Tracking | Track shipments with GPS-enabled vehicles |
| 📄 E-Way Bill | Auto-generate E-Way Bills integrated with GSTN |
| 💳 Secure Payments | Escrow-based payments with multiple options |
| 📊 Analytics | View booking history, spending patterns, reports |

### For Carriers (Transport Companies)

| Feature | Description |
|---------|-------------|
| 🔎 Browse Loads | Find loads by location, type, route |
| 🚛 Fleet Management | List and manage vehicle fleet |
| 📅 Booking Management | Accept/reject bookings, manage schedule |
| 💰 Quick Payments | Get paid via UPI or bank transfer (within 7 days) |
| ⭐ Reputation System | Build trust through ratings and reviews |
| 🔄 Return Loads | Find loads for return trips to reduce deadhead |

### Platform Features

| Feature | Description |
|---------|-------------|
| 🌐 **Bilingual** | English + Hindi language toggle |
| ⚡ **Real-time** | WebSocket-based live updates |
| 🤖 **Smart Matching** | AI-powered load-carrier pairing |
| 📱 **Responsive** | Works on desktop, tablet, mobile |
| 🔐 **Secure** | OAuth2, JWT, encrypted data |

---

## Vehicle Categories Supported

Trucky supports all commercial vehicle categories as per MoRTH regulations:

| Category | GVW | Payload | Typical Use |
|----------|-----|---------|-------------|
| 🚐 SCV | Up to 3.5T | 500kg-1T | Last-mile delivery |
| 🚛 LCV | 3.5T-7.5T | 1T-2.5T | Regional transport |
| 🚚 ICV | 7.5T-12T | 3.5T-7T | Medium haul |
| 🚛 MCV | 12T-16.2T | 8T-12T | Highway freight |
| 🚛 HCV | 16.2T-25T | 15T-18T | Long haul |
| 🚛 Multi-Axle | 25T+ | 20T-35T | Heavy cargo |

---

## Target Markets

### Delhi NCR (Phase 1)

| State | Industrial Clusters |
|-------|---------------------|
| **Delhi** | Bawana, Okhla, Naraina, Mayapuri, Narela, Wazirpur |
| **Noida** | UPSIDC areas, Electronics hub |
| **Greater Noida** | MNC manufacturing, MMLH |
| **Gurgaon** | Udyog Vihar, Manesar |
| **Faridabad** | HSIIDC areas, IMT |
| **Ghaziabad** | Sahibabad |

### Expansion (Phase 2-3)
- Phase 2: Jaipur, Lucknow, Chandigarh
- Phase 3: Mumbai, Bangalore, Chennai
- Phase 4: Pan-India

---

## Tech Stack

| Layer | Technology | Provider |
|-------|------------|----------|
| **Frontend** | React.js, Next.js | Vercel (free) |
| **Mobile** | React Native (planned) | Expo |
| **Backend** | Node.js, Express | Render (free) |
| **Database** | PostgreSQL | Supabase (free) |
| **Auth** | Firebase Auth | Firebase (free) |
| **Real-time** | Socket.io | Render |
| **Payment** | Razorpay | No setup fee |
| **Maps** | Google Maps API | $200/month credit |
| **i18n** | react-i18next | Free |
| **Storage** | Cloudinary | Free 25GB |
| **Hosting** | Vercel + Render | Free tier |

### Free Tier Cost Estimate

| Service | Monthly Cost |
|---------|--------------|
| Vercel (Frontend) | ₹0 |
| Render (Backend) | ₹0 |
| Supabase (Database) | ₹0 |
| Firebase (Auth) | ₹0 |
| Razorpay (Payment) | ₹0 (per txn) |
| Google Maps | ₹0-500 |
| Cloudinary (Storage) | ₹0 |
| **Total** | **₹0-500/month** |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL database (or Supabase account)
- Razorpay account
- Google Maps API key
- Firebase project

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/trucky.git

# Navigate to project
cd trucky

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/trucky

# Firebase Authentication
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id

# Razorpay Payment
RAZORPAY_KEY=rzp_test_xxxxxx
RAZORPAY_SECRET=your_secret

# Google Maps
GOOGLE_MAPS_API_KEY=your_api_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
NODE_ENV=development
```

---

## API Documentation

### Base URL
```
Development: http://localhost:5000/api/v1
Production: https://api.trucky.in/v1
```

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Register new user |
| POST | /auth/login | Login user |
| POST | /auth/verify | Verify KYC |

### Load Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /loads | Create new load |
| GET | /loads | Search loads |
| GET | /loads/:id | Get load details |
| PUT | /loads/:id | Update load |

### Booking Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /bookings | Create booking |
| GET | /bookings | List bookings |
| PUT | /bookings/:id | Update booking |
| PUT | /bookings/:id/status | Update status |

### E-Way Bill Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /ewaybill/generate | Generate E-Way Bill |
| GET | /ewaybill/:id | Get E-Way Bill |

### Tracking Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tracks/:bookingId | Get real-time location |

### Payment Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /payments/initiate | Initiate payment |
| GET | /payments/:id | Get payment status |

---

## Project Structure

```
trucky/
├── apps/
│   ├── web/                    # Next.js frontend
│   │   ├── components/         # React components
│   │   ├── pages/              # Next.js pages
│   │   ├── hooks/              # Custom React hooks
│   │   ├── styles/             # CSS/SCSS
│   │   └── public/             # Static assets
│   │
│   └── api/                    # Express backend
│       ├── src/
│       │   ├── routes/         # API routes
│       │   ├── controllers/    # Request handlers
│       │   ├── models/         # Database models
│       │   ├── services/       # Business logic
│       │   ├── middleware/      # Custom middleware
│       │   └── utils/          # Utility functions
│       └── prisma/             # Prisma schema & migrations
│
├── packages/
│   ├── ui/                     # Shared UI components
│   ├── database/               # Prisma schema & migrations
│   ├── i18n/                   # Translation files
│   │   ├── locales/
│   │   │   ├── en/             # English
│   │   │   │   ├── common.json
│   │   │   │   ├── auth.json
│   │   │   │   ├── loads.json
│   │   │   │   └── bookings.json
│   │   │   └── hi/             # Hindi
│   │   │       ├── common.json
│   │   │       ├── auth.json
│   │   │       ├── loads.json
│   │   │       └── bookings.json
│   │   └── index.ts
│   └── types/                  # Shared TypeScript types
│
├── docs/                       # Documentation
├── scripts/                    # Build/deploy scripts
├── .env.example                # Environment template
├── package.json                # Root package.json
├── lerna.json                  # Monorepo config
├── README.md                   # This file
└── memory.md                   # Project context memory
```

---

## Translation Example

### English (en/common.json)
```json
{
  "app": {
    "name": "Trucky",
    "tagline": "Your Freight, Our Network"
  },
  "nav": {
    "home": "Home",
    "loads": "Loads",
    "bookings": "Bookings",
    "tracking": "Tracking",
    "payments": "Payments",
    "settings": "Settings"
  },
  "load": {
    "create": "Create Load",
    "origin": "Origin",
    "destination": "Destination",
    "weight": "Weight (kg)",
    "vehicleType": "Vehicle Type"
  }
}
```

### Hindi (hi/common.json)
```json
{
  "app": {
    "name": "Trucky",
    "tagline": "आपका माल, हमारा नेटवर्क"
  },
  "nav": {
    "home": "होम",
    "loads": "लोड",
    "bookings": "बुकिंग",
    "tracking": "ट्रैकिंग",
    "payments": "भुगतान",
    "settings": "सेटिंग्स"
  },
  "load": {
    "create": "लोड बनाएं",
    "origin": "उत्पत्ति",
    "destination": "गंतव्य",
    "weight": "वजन (किलोग्राम)",
    "vehicleType": "वाहन का प्रकार"
  }
}
```

---

## Roadmap

### Phase 1: Foundation (Weeks 1-4)
- [x] Research & planning
- [ ] Project setup (monorepo)
- [ ] Backend API development
- [ ] Database schema & migrations
- [ ] Authentication system

### Phase 2: Core Features (Weeks 5-8)
- [ ] Load posting feature
- [ ] Carrier listing feature
- [ ] Basic matching algorithm
- [ ] Booking system
- [ ] Hindi language support

### Phase 3: Enhanced Features (Weeks 9-12)
- [ ] Payment integration (Razorpay)
- [ ] E-Way Bill integration (GSTN)
- [ ] Real-time GPS tracking
- [ ] Rating & review system

### Phase 4: Launch (Weeks 13-16)
- [ ] Beta testing
- [ ] Performance optimization
- [ ] Delhi NCR launch
- [ ] User feedback & iteration

---

## Contributing

This is currently a solo project. However, if you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Contact

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## Acknowledgments

- [Motor Vehicles Act, 1988](https://www.indiacode.nic.in/bitstream/123456789/2111/1/A1988-59.pdf) - Indian transport regulations
- [GSTN E-Way Bill Portal](https://docs.ewaybillgst.gov.in/) - E-Way Bill documentation
- [Supabase](https://supabase.com/) - Free tier PostgreSQL
- [Render](https://render.com/) - Free tier hosting
- [Razorpay](https://razorpay.com/) - Indian payment gateway

---

<div align="center">

**Built with ❤️ for Indian Logistics**

*Connecting factories with wheels, one load at a time.*

</div>
