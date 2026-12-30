# Trucky Design System
## Indian Desi Truck Art × Modern TypeScript UI

---

## 🎨 Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| **Truck Green** | `#1B5E20` | Headers, primary buttons, navbar |
| **Navy Blue** | `#0D1B3E` | Backgrounds, footer, cards |
| **Marigold Yellow** | `#F9A825` | Accent, highlights, badges |
| **Truck Orange** | `#E65100` | CTAs, warnings, icons |

### Secondary Colors
| Name | Hex | Usage |
|------|-----|-------|
| **Sand Cream** | `#FFF8E1` | Page backgrounds |
| **White** | `#FFFFFF` | Cards, modals |
| **Charcoal** | `#212121` | Body text |
| **Steel Gray** | `#757575` | Secondary text, borders |

### Status Colors
| Name | Hex | Usage |
|------|-----|-------|
| **Success** | `#2E7D32` | Delivered, confirmed |
| **Warning** | `#F57F17` | Pending, in transit |
| **Error** | `#C62828` | Cancelled, failed |
| **Info** | `#1565C0` | Informational |

### Gradient (Desi Truck Style)
```css
/* Hero gradient - reminiscent of truck side panels */
background: linear-gradient(135deg, #1B5E20 0%, #0D1B3E 50%, #E65100 100%);

/* Card hover effect */
background: linear-gradient(135deg, #FFF8E1 0%, #FFFFFF 100%);

/* Indian truck art border pattern */
border-image: repeating-linear-gradient(
  45deg,
  #F9A825 0px,
  #F9A825 10px,
  #E65100 10px,
  #E65100 20px,
  #1B5E20 20px,
  #1B5E20 30px
) 10;
```

---

## 🖋️ Typography

### Font Stack
```css
/* Primary - Clean, modern */
font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;

/* Hindi - Devanagari support */
font-family: 'Noto Sans Devanagari', 'Mangal', sans-serif;

/* Accent - For decorative elements (truck art style) */
font-family: 'Russo One', 'Bebas Neue', sans-serif;
```

### Type Scale
| Element | Size | Weight | Color |
|---------|------|--------|-------|
| H1 (Hero) | 48px | 800 | Navy Blue |
| H2 (Section) | 32px | 700 | Navy Blue |
| H3 (Card) | 24px | 600 | Charcoal |
| Body | 16px | 400 | Charcoal |
| Small | 14px | 400 | Steel Gray |
| Badge | 12px | 600 | White on Navy |

---

## 🧩 Component Library

### 1. Navbar
```
┌─────────────────────────────────────────────────────────────┐
│  🚛 TRUCKY    Home  Loads  Bookings  Tracking    [🌐 EN/HI] │
│  ─────────────────────────────────────────────────────────  │
│  (Navy Blue bg, White text, Green active indicator)         │
└─────────────────────────────────────────────────────────────┘
```

### 2. Hero Section
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ╔═══════════════════════════════════════════════════════╗   │
│  ║  🚛 YOUR FREIGHT, OUR NETWORK                        ║   │
│  ║                                                       ║   │
│  ║  Connecting Factories with Transport Companies        ║   │
│  ║                                                       ║   │
│  ║  [Post a Load]  [Find Loads]                          ║   │
│  ╚═══════════════════════════════════════════════════════╝   │
│                                                             │
│  (Gradient bg with truck art decorative border)             │
└─────────────────────────────────────────────────────────────┘
```

### 3. Feature Cards
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  📦 Post     │  │  🔎 Find     │  │  📍 Track    │
│     Loads    │  │     Loads    │  │   Shipments  │
│              │  │              │  │              │
│  Quick load  │  │  Browse by   │  │  Real-time   │
│  posting     │  │  route/type  │  │  GPS tracking│
│              │  │              │  │              │
│  [Get Started]│  │  [Browse]   │  │  [Track Now] │
└──────────────┘  └──────────────┘  └──────────────┘
(White bg, Navy header, Orange CTA, Green border-top)
```

### 4. Load Card
```
┌─────────────────────────────────────────────────────────────┐
│  🏭 Bawana, Delhi ──────────── 🏭 Manesar, Gurgaon        │
│  ─────────────────────────────────────────────────────────  │
│  📦 5 tons  |  🚛 MCV  |  📅 Today                         │
│  💰 ₹12,500                            [Accept Booking]     │
│  ⭐ 4.8 | 150 trips                                         │
└─────────────────────────────────────────────────────────────┘
(White card, Green left border, Yellow star, Orange button)
```

### 5. Status Badge
```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Pending   │  │  In Transit │  │  Delivered  │
│  (Yellow)   │  │   (Blue)    │  │   (Green)   │
└─────────────┘  └─────────────┘  └─────────────┘
```

### 6. Form Elements
```
┌─────────────────────────────────────┐
│  Origin                             │
│  ┌─────────────────────────────────┐│
│  │ 📍 Select pickup location       ││
│  └─────────────────────────────────┘│
│  (White bg, Navy border, Green focus)│
└─────────────────────────────────────┘
```

### 7. CTA Buttons
```
[  Post a Load  ]  ← Primary (Green bg, White text)
[  Find Loads   ]  ← Secondary (Navy bg, White text)
[  Get Quote    ]  ← Accent (Orange bg, White text)
[  Cancel       ]  ← Ghost (Transparent, Navy text)
```

---

## 🎭 Desi Truck Art Elements

### Decorative Patterns
```
┌─────────────────────────────────────────────────────────────┐
│  ════════════════════════════════════════════════════════  │
│  ▓▓▓░░░▓▓▓░░░▓▓▓░░░▓▓▓░░░▓▓▓░░░▓▓▓░░░▓▓▓░░░▓▓▓░░░▓▓▓  │
│  ════════════════════════════════════════════════════════  │
│                                                             │
│  (Used as section dividers - inspired by truck panel art)   │
└─────────────────────────────────────────────────────────────┘
```

### Icon Style
- Rounded, bold icons (Lucide or Heroicons)
- Orange/Green accent colors
- 24px default size

### Card Decorations
```
┌─────────────────────────────┐
│ ▲ ▲ ▲ (Yellow triangles)    │  ← Top decorative border
│                             │
│  Card Content               │
│                             │
│ ▼ ▼ ▼ (Green triangles)    │  ← Bottom decorative border
└─────────────────────────────┘
```

---

## 📐 Layout System

### Page Structure
```
┌─────────────────────────────────────────────────────────────┐
│                        NAVBAR                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                      HERO SECTION                            │
│                    (Gradient bg)                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    FEATURE CARDS                             │
│                  (3-column grid)                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    CONTENT SECTION                           │
│              (Loads, Bookings, etc.)                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                        FOOTER                                │
│              (Navy bg, White text)                           │
└─────────────────────────────────────────────────────────────┘
```

### Grid System
```
Desktop:  12 columns, 24px gutter
Tablet:   8 columns, 16px gutter
Mobile:   4 columns, 16px gutter

Max width: 1280px (centered)
```

---

## 🌐 Bilingual Support

### Hindi Typography
```css
/* Hindi text should be slightly larger for readability */
.hindi-text {
  font-family: 'Noto Sans Devanagari', sans-serif;
  font-size: 1.1em; /* 10% larger than English */
  line-height: 1.8; /* More line height for Devanagari */
}
```

### Layout Shifts
- English: Left-aligned
- Hindi: Left-aligned (not right-to-left)
- Text expansion: Allow 30% more width for Hindi

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 640px | Single column, stacked |
| Tablet | 640-1024px | 2 columns |
| Desktop | > 1024px | 3-4 columns |

---

## 🎯 Page-Specific Designs

### Home Page
1. Navbar (fixed top)
2. Hero with truck art gradient
3. 3 Feature cards (Post, Find, Track)
4. Stats section (1000+ loads, 500+ carriers)
5. How it works (3 steps)
6. Testimonials
7. Footer

### Loads Page
1. Navbar
2. Search/filter bar (Origin, Destination, Date, Vehicle Type)
3. Load cards grid (left sidebar filters on desktop)
4. Pagination

### Bookings Page
1. Navbar
2. Tab navigation (All, Pending, Active, Completed)
3. Booking cards with status badges
4. Detail modal on click

### Tracking Page
1. Navbar
2. Map view (Google Maps embed)
3. Trip details sidebar
4. Live location updates (WebSocket)
