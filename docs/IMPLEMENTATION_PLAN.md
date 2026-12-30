# Trucky Implementation Plan
## For deepseek — Code Generation Only

> **Model Roles:**
> - **mimo:** Plan, organize, research, documentation (non-tech tasks)
> - **deepseek:** Code generation based on this implementation plan

---

## Step 1: Root Project Setup

### 1.1 Initialize Git
```bash
git init
```

### 1.2 Create `package.json` at root
```json
{
  "name": "trucky",
  "version": "0.1.0",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:api\" \"npm run dev:web\"",
    "dev:web": "npm run dev --workspace=apps/web",
    "dev:api": "npm run dev --workspace=apps/api",
    "build": "npm run build --workspace=apps/web && npm run build --workspace=apps/api",
    "db:generate": "npm run db:generate --workspace=packages/database",
    "db:push": "npm run db:push --workspace=packages/database"
  },
  "devDependencies": {
    "concurrently": "^9.1.0",
    "typescript": "^5.7.0"
  }
}
```

### 1.3 Create `.gitignore`
```
node_modules/
dist/
.next/
.env
.DS_Store
*.log
```

### 1.4 Create `.env.example`
```
DATABASE_URL=postgresql://user:pass@localhost:5432/trucky
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
RAZORPAY_KEY=rzp_test_xxxxxx
RAZORPAY_SECRET=your_secret
GOOGLE_MAPS_API_KEY=your_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
NODE_ENV=development
```

### 1.5 Create `.nvmrc`
```
22
```

### 1.6 Run
```bash
npm install
```

---

## Step 2: Backend (`apps/api/`)

### 2.1 Create `apps/api/package.json`
```json
{
  "name": "api",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "@prisma/client": "^6.1.0",
    "cors": "^2.8.5",
    "dotenv": "^16.4.7",
    "express": "^4.21.0",
    "helmet": "^8.0.0"
  },
  "devDependencies": {
    "@types/cors": "^2.8.17",
    "@types/express": "^5.0.0",
    "@types/node": "^22.0.0",
    "prisma": "^6.1.0",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.7.0"
  }
}
```

### 2.2 Create `apps/api/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 2.3 Create `apps/api/src/index.ts`
```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import healthRoutes from './routes/health';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/v1', healthRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
```

### 2.4 Create `apps/api/src/routes/health.ts`
```typescript
import { Router, Request, Response } from 'express';

const router = Router();

router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'trucky-api',
    timestamp: new Date().toISOString()
  });
});

export default router;
```

### 2.5 Run
```bash
mkdir -p apps/api/src/routes
cd apps/api && npm install
```

---

## Step 3: Frontend (`apps/web/`)

### 3.1 Create Next.js App
```bash
npx create-next-app@latest apps/web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

### 3.2 Install i18n Dependencies
```bash
cd apps/web && npm install react-i18next i18next
```

### 3.3 Replace `apps/web/src/app/page.tsx`
```tsx
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Trucky</h1>
      <p className="mt-4 text-xl text-gray-600">
        Digital Freight Marketplace
      </p>
      <p className="mt-2 text-gray-500">
        Connecting factories with transport companies
      </p>
    </main>
  );
}
```

---

## Step 4: Shared Packages

### 4a. `packages/types/`

**Create `packages/types/package.json`**
```json
{
  "name": "@trucky/types",
  "version": "0.1.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.7.0"
  }
}
```

**Create `packages/types/tsconfig.json`**
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "declaration": true,
    "declarationMap": true
  },
  "include": ["src/**/*"]
}
```

**Create `packages/types/src/index.ts`**
```typescript
export type UserRole = 'shipper' | 'carrier' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password_hash: string;
  language_preference: 'en' | 'hi';
  role: UserRole;
  created_at: Date;
}

export interface ShipperProfile {
  id: string;
  user_id: string;
  company_name: string;
  gstin: string;
  address: string;
  industry_type: string;
  is_verified: boolean;
}

export interface CarrierProfile {
  id: string;
  user_id: string;
  company_name: string;
  fleet_size: number;
  operating_areas: string[];
  is_verified: boolean;
}

export type VehicleType = 'SCV' | 'LCV' | 'ICV' | 'MCV' | 'HCV' | 'Multi-Axle';

export interface Vehicle {
  id: string;
  carrier_id: string;
  type: VehicleType;
  registration_number: string;
  capacity: number;
  gps_enabled: boolean;
}

export type LoadStatus = 'draft' | 'available' | 'booked' | 'in_transit' | 'delivered' | 'cancelled';

export interface Load {
  id: string;
  shipper_id: string;
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  vehicle_type: VehicleType;
  status: LoadStatus;
  created_at: Date;
}

export type BookingStatus = 'pending' | 'confirmed' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';

export interface Booking {
  id: string;
  load_id: string;
  carrier_id: string;
  vehicle_id: string;
  status: BookingStatus;
  quoted_price: number;
  final_price: number;
  created_at: Date;
}

export interface EwayBill {
  id: string;
  booking_id: string;
  eway_bill_number: string;
  valid_until: Date;
  generated_at: Date;
}

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  booking_id: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  paid_at: Date;
}

export interface Tracking {
  id: string;
  booking_id: string;
  lat: number;
  lng: number;
  timestamp: Date;
  status: string;
}

export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  rating: number;
  comment: string;
  created_at: Date;
}
```

---

### 4b. `packages/i18n/`

**Create `packages/i18n/package.json`**
```json
{
  "name": "@trucky/i18n",
  "version": "0.1.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.7.0"
  }
}
```

**Create `packages/i18n/tsconfig.json`**
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "declaration": true,
    "declarationMap": true
  },
  "include": ["src/**/*"]
}
```

**Create `packages/i18n/src/index.ts`**
```typescript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en/common.json';
import hi from './locales/hi/common.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
```

**Create `packages/i18n/src/locales/en/common.json`**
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
    "vehicleType": "Vehicle Type",
    "status": {
      "draft": "Draft",
      "available": "Available",
      "booked": "Booked",
      "in_transit": "In Transit",
      "delivered": "Delivered",
      "cancelled": "Cancelled"
    }
  },
  "booking": {
    "create": "Create Booking",
    "status": {
      "pending": "Pending",
      "confirmed": "Confirmed",
      "picked_up": "Picked Up",
      "in_transit": "In Transit",
      "delivered": "Delivered",
      "cancelled": "Cancelled"
    }
  },
  "auth": {
    "login": "Login",
    "register": "Register",
    "logout": "Logout"
  }
}
```

**Create `packages/i18n/src/locales/hi/common.json`**
```json
{
  "app": {
    "name": "ट्रकी",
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
    "vehicleType": "वाहन का प्रकार",
    "status": {
      "draft": "ड्राफ्ट",
      "available": "उपलब्ध",
      "booked": "बुक किया गया",
      "in_transit": "रास्ते में",
      "delivered": "वितरित",
      "cancelled": "रद्द"
    }
  },
  "booking": {
    "create": "बुकिंग बनाएं",
    "status": {
      "pending": "लंबित",
      "confirmed": "पुष्टि",
      "picked_up": "उठाया गया",
      "in_transit": "रास्ते में",
      "delivered": "वितरित",
      "cancelled": "रद्द"
    }
  },
  "auth": {
    "login": "लॉगिन",
    "register": "रजिस्टर",
    "logout": "लॉगआउट"
  }
}
```

---

### 4c. `packages/database/`

**Create `packages/database/package.json`**
```json
{
  "name": "@trucky/database",
  "version": "0.1.0",
  "private": true,
  "main": "./src/index.ts",
  "scripts": {
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "@prisma/client": "^6.1.0"
  },
  "devDependencies": {
    "prisma": "^6.1.0",
    "typescript": "^5.7.0"
  }
}
```

**Create `packages/database/prisma/schema.prisma`**
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum UserRole {
  shipper
  carrier
  admin
}

enum VehicleType {
  SCV
  LCV
  ICV
  MCV
  HCV
  MultiAxle
}

enum LoadStatus {
  draft
  available
  booked
  in_transit
  delivered
  cancelled
}

enum BookingStatus {
  pending
  confirmed
  picked_up
  in_transit
  delivered
  cancelled
}

enum PaymentStatus {
  pending
  processing
  completed
  failed
  refunded
}

model User {
  id                   String           @id @default(uuid())
  name                 String
  email                String           @unique
  phone                String           @unique
  password_hash        String
  language_preference  String           @default("en")
  role                 UserRole
  created_at           DateTime         @default(now())
  shipper_profile      ShipperProfile?
  carrier_profile      CarrierProfile?
  reviews              Review[]

  @@map("users")
}

model ShipperProfile {
  id             String   @id @default(uuid())
  user_id        String   @unique
  company_name   String
  gstin          String?
  address        String
  industry_type  String?
  is_verified    Boolean  @default(false)
  user           User     @relation(fields: [user_id], references: [id])
  loads          Load[]

  @@map("shipper_profiles")
}

model CarrierProfile {
  id              String    @id @default(uuid())
  user_id         String    @unique
  company_name    String
  fleet_size      Int       @default(0)
  operating_areas String[]
  is_verified     Boolean   @default(false)
  user            User      @relation(fields: [user_id], references: [id])
  vehicles        Vehicle[]
  bookings        Booking[]

  @@map("carrier_profiles")
}

model Vehicle {
  id                 String         @id @default(uuid())
  carrier_id         String
  type               VehicleType
  registration_number String
  capacity           Float
  gps_enabled        Boolean        @default(false)
  carrier            CarrierProfile @relation(fields: [carrier_id], references: [id])
  bookings           Booking[]

  @@map("vehicles")
}

model Load {
  id            String     @id @default(uuid())
  shipper_id    String
  origin        String
  destination   String
  weight        Float
  volume        Float?
  vehicle_type  VehicleType
  status        LoadStatus @default(draft)
  created_at    DateTime   @default(now())
  shipper       ShipperProfile @relation(fields: [shipper_id], references: [id])
  bookings      Booking[]

  @@map("loads")
}

model Booking {
  id           String        @id @default(uuid())
  load_id      String
  carrier_id   String
  vehicle_id   String
  status       BookingStatus @default(pending)
  quoted_price Float?
  final_price  Float?
  created_at   DateTime      @default(now())
  load         Load          @relation(fields: [load_id], references: [id])
  carrier      CarrierProfile @relation(fields: [carrier_id], references: [id])
  vehicle      Vehicle       @relation(fields: [vehicle_id], references: [id])
  eway_bill    EwayBill?
  payment      Payment?
  tracking     Tracking[]

  @@map("bookings")
}

model EwayBill {
  id                String   @id @default(uuid())
  booking_id        String   @unique
  eway_bill_number  String
  valid_until       DateTime
  generated_at      DateTime @default(now())
  booking           Booking  @relation(fields: [booking_id], references: [id])

  @@map("eway_bills")
}

model Payment {
  id          String        @id @default(uuid())
  booking_id  String        @unique
  amount      Float
  method      String
  status      PaymentStatus @default(pending)
  paid_at     DateTime?
  booking     Booking       @relation(fields: [booking_id], references: [id])

  @@map("payments")
}

model Tracking {
  id          String   @id @default(uuid())
  booking_id  String
  lat         Float
  lng         Float
  timestamp   DateTime @default(now())
  status      String?
  booking     Booking  @relation(fields: [booking_id], references: [id])

  @@map("tracking")
}

model Review {
  id          String   @id @default(uuid())
  booking_id  String
  reviewer_id String
  rating      Int
  comment     String?
  created_at  DateTime @default(now())
  user        User     @relation(fields: [reviewer_id], references: [id])

  @@map("reviews")
}
```

---

## Step 5: Final Verification

### 5.0 Auto-Update Docs (Run AFTER Every Build)
```bash
npm run docs
```
This updates `memory.md`, `README.md`, and this file automatically.
> **deepseek rule:** Always run `npm run docs` after generating any code.

### 5.1 Run from root
```bash
npm run dev
```

### 5.2 Expected Result
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`
- `GET http://localhost:5000/api/v1/health` returns `{"status":"ok","service":"trucky-api","timestamp":"..."}`

---

## Step 6: UI/UX Design — Stitch MCP (Desi Truck Art Style)

> **Scheduled for:** Tomorrow (requires Google Cloud project setup)

### 6.0 Prerequisites
1. Create Google Cloud project at console.cloud.google.com
2. Enable Stitch API
3. Authenticate Stitch MCP (OAuth on first use)

### 6.1 Design System (Already Created)
- See `DESIGN_SYSTEM.md` for full color palette, typography, components
- Colors: Truck Green (#1B5E20), Navy (#0D1B3E), Marigold (#F9A825), Orange (#E65100)
- Style: Indian desi truck art meets modern TypeScript UI

### 6.2 Stitch MCP Screens to Generate
1. **Landing Page** — Hero with truck art gradient, feature cards, stats
2. **Loads Search Page** — Filter bar + load cards grid
3. **Bookings Page** — Tab navigation + booking cards
4. **Tracking Page** — Map view + trip details
5. **Auth Pages** — Login/Register forms
6. **Dashboard** — Shipper/Carrier dashboards

### 6.3 After Stitch Generation
1. deepseek converts Stitch HTML → React/Next.js components
2. Integrates with existing Tailwind config
3. Adds i18n support (EN/HI)
4. Runs `npm run docs` to update progress

---

## File Creation Summary

| # | File | Purpose |
|---|------|---------|
| 1 | `package.json` | Root workspace config |
| 2 | `.gitignore` | Git ignores |
| 3 | `.env.example` | Environment template |
| 4 | `.nvmrc` | Node version |
| 5 | `apps/api/package.json` | Backend dependencies |
| 6 | `apps/api/tsconfig.json` | Backend TS config |
| 7 | `apps/api/src/index.ts` | Express server entry |
| 8 | `apps/api/src/routes/health.ts` | Health check endpoint |
| 9 | `apps/web/*` | Next.js app (via create-next-app) |
| 10 | `packages/types/package.json` | Types package config |
| 11 | `packages/types/tsconfig.json` | Types TS config |
| 12 | `packages/types/src/index.ts` | All entity interfaces |
| 13 | `packages/i18n/package.json` | i18n package config |
| 14 | `packages/i18n/tsconfig.json` | i18n TS config |
| 15 | `packages/i18n/src/index.ts` | i18n setup |
| 16 | `packages/i18n/src/locales/en/common.json` | English translations |
| 17 | `packages/i18n/src/locales/hi/common.json` | Hindi translations |
| 18 | `packages/database/package.json` | Database package config |
| 19 | `packages/database/prisma/schema.prisma` | Full ER schema |
