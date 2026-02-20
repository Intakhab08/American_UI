# American Airline Website - Complete Tech Stack

## 🛠️ Core Technologies

### Frontend Framework
- **React**: `^18.3.0` (Latest stable)
- **TypeScript**: `^5.0.0`
- **Build Tool**: Vite (implied by Figma Make infrastructure)

### Styling
- **Tailwind CSS**: `^4.0.0` (Latest - uses CSS-based configuration)
- **CSS Variables**: Custom design tokens in `globals.css`

---

## 📦 Dependencies

### UI Component Libraries

#### Radix UI Primitives
All Radix UI components use specific versions:
- `@radix-ui/react-accordion`: `^1.2.3`
- `@radix-ui/react-alert-dialog`: `^1.1.4`
- `@radix-ui/react-aspect-ratio`: `^1.1.1`
- `@radix-ui/react-avatar`: `^1.1.2`
- `@radix-ui/react-checkbox`: `^1.1.3`
- `@radix-ui/react-collapsible`: `^1.1.2`
- `@radix-ui/react-context-menu`: `^2.2.4`
- `@radix-ui/react-dialog`: `^1.1.4`
- `@radix-ui/react-dropdown-menu`: `^2.1.4`
- `@radix-ui/react-hover-card`: `^1.1.4`
- `@radix-ui/react-label`: `^2.1.1`
- `@radix-ui/react-menubar`: `^1.1.4`
- `@radix-ui/react-navigation-menu`: `^1.2.3`
- `@radix-ui/react-popover`: `^1.1.4`
- `@radix-ui/react-progress`: `^1.1.1`
- `@radix-ui/react-radio-group`: `^1.2.3`
- `@radix-ui/react-scroll-area`: `^1.2.2`
- `@radix-ui/react-select`: `^2.1.4`
- `@radix-ui/react-separator`: `^1.1.1`
- `@radix-ui/react-slider`: `^1.2.1`
- `@radix-ui/react-slot`: `^1.1.2`
- `@radix-ui/react-switch`: `^1.1.2`
- `@radix-ui/react-tabs`: `^1.1.2`
- `@radix-ui/react-toast`: `^1.2.4`
- `@radix-ui/react-toggle`: `^1.1.1`
- `@radix-ui/react-toggle-group`: `^1.1.1`
- `@radix-ui/react-tooltip`: `^1.1.6`

#### Icon Library
- **lucide-react**: `^0.487.0`

#### Date/Calendar Components
- **react-day-picker**: `^8.10.1`
- **date-fns**: `^2.30.0` (for date formatting)

#### Utility Libraries
- **class-variance-authority**: `^0.7.1` (for component variant management)
- **clsx**: `^2.1.0` (for conditional classNames)
- **tailwind-merge**: `^2.2.0` (for merging Tailwind classes)

#### Toast Notifications
- **sonner**: `^2.0.3`

#### Form Management
- **react-hook-form**: `^7.55.0` (specific version required)

#### Charts & Visualization
- **recharts**: `^2.10.0` (if needed for analytics)

---

## 🎨 Icons Used (Lucide React)

### Imported Icons
```typescript
import {
  Plane,           // Logo, airline icon
  User,            // User account
  Menu,            // Mobile menu
  MapPin,          // Location/destination
  Calendar,        // Date picker
  Users,           // Passengers
  Search,          // Search button
  ArrowRight,      // Forward navigation
  ArrowLeft,       // Back navigation
  Shield,          // Security/features
  Clock,           // Time/support
  Globe,           // Network/worldwide
  X,               // Close buttons
  Check,           // Success/checkmarks
  AlertCircle,     // Alerts/warnings
  CreditCard,      // Payment
  FileText,        // Documents/booking
  Download,        // Download boarding pass
  Printer,         // Print functionality
  ChevronDown,     // Dropdown indicators
  ChevronLeft,     // Carousel/navigation
  ChevronRight,    // Carousel/navigation
  ChevronUp,       // Collapse/expand
  Mail,            // Email
  Phone,           // Contact
  MoreHorizontal,  // More options
  MoreVertical     // Vertical menu
} from 'lucide-react';
```

**Version**: `0.487.0`

---

## 📁 Project Structure

```
American-airline/
├── src/
│   ├── App.tsx                          # Main app component (TypeScript)
│   ├── components/
│   │   ├── Navbar.tsx                   # Navigation bar
│   │   ├── FlightSearch.tsx             # Search form
│   │   ├── FlightResults.tsx            # Results display
│   │   ├── BookingForm.tsx              # Booking form
│   │   ├── BookingConfirmation.tsx      # Confirmation page
│   │   ├── ManageBooking.tsx            # Booking management
│   │   ├── CheckIn.tsx                  # Check-in page
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx    # Image component
│   │   ├── pages/                       # Static pages
│   │   │   ├── AboutUs.tsx
│   │   │   ├── Careers.tsx
│   │   │   ├── Press.tsx
│   │   │   ├── Blog.tsx
│   │   │   ├── HelpCenter.tsx
│   │   │   ├── ContactUs.tsx
│   │   │   ├── TravelAlerts.tsx
│   │   │   ├── FAQs.tsx
│   │   │   ├── TermsOfService.tsx
│   │   │   ├── PrivacyPolicy.tsx
│   │   │   ├── CookiePolicy.tsx
│   │   │   └── Accessibility.tsx
│   │   └── ui/                          # Reusable UI components
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── card.tsx
│   │       ├── select.tsx
│   │       ├── radio-group.tsx
│   │       ├── checkbox.tsx
│   │       ├── calendar.tsx
│   │       ├── dialog.tsx
│   │       ├── alert.tsx
│   │       ├── badge.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       ├── accordion.tsx
│   │       ├── separator.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── aspect-ratio.tsx
│   │       ├── avatar.tsx
│   │       ├── breadcrumb.tsx
│   │       ├── carousel.tsx
│   │       ├── chart.tsx
│   │       ├── collapsible.tsx
│   │       ├── command.tsx
│   │       ├── context-menu.tsx
│   │       ├── drawer.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── form.tsx
│   │       ├── hover-card.tsx
│   │       ├── input-otp.tsx
│   │       ├── menubar.tsx
│   │       ├── navigation-menu.tsx
│   │       ├── pagination.tsx
│   │       ├── popover.tsx
│   │       ├── progress.tsx
│   │       ├── resizable.tsx
│   │       ├── scroll-area.tsx
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── slider.tsx
│   │       ├── sonner.tsx
│   │       ├── switch.tsx
│   │       ├── textarea.tsx
│   │       ├── toggle.tsx
│   │       ├── toggle-group.tsx
│   │       ├── tooltip.tsx
│   │       ├── use-mobile.ts
│   │       └── utils.ts
│   ├── styles/
│   │   └── globals.css                  # Global styles & CSS variables
│   ├── selenium_tests/                  # Testing files
│   │   ├── American_Tests.side
│   │   ├── test_airline_website.py
│   │   └── ... (test documentation)
│   └── index.html
├── package.json
├── tsconfig.json                         # TypeScript configuration
├── tailwind.config.js                    # Tailwind config (v4 uses CSS)
└── vite.config.ts                        # Vite configuration
```

---

## 🔧 TypeScript Configuration

### tsconfig.json (Typical Setup)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 🎨 Tailwind CSS v4.0 Configuration

### In `globals.css` (CSS-based config)
```css
@custom-variant dark (&:is(.dark *));

:root {
  /* Design tokens defined as CSS variables */
  --font-size: 16px;
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --primary: #030213;
  --primary-foreground: oklch(1 0 0);
  /* ... more variables */
  --radius: 0.625rem;
}

@theme inline {
  /* Tailwind color tokens */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  /* ... mapped to Tailwind utilities */
}

@layer base {
  /* Base styles */
}
```

**Note**: Tailwind v4 uses CSS-based configuration instead of `tailwind.config.js`

---

## 📦 Package.json (Reconstructed)

```json
{
  "name": "American-airline",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.4",
    "@radix-ui/react-aspect-ratio": "^1.1.1",
    "@radix-ui/react-avatar": "^1.1.2",
    "@radix-ui/react-checkbox": "^1.1.3",
    "@radix-ui/react-collapsible": "^1.1.2",
    "@radix-ui/react-context-menu": "^2.2.4",
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-dropdown-menu": "^2.1.4",
    "@radix-ui/react-hover-card": "^1.1.4",
    "@radix-ui/react-label": "^2.1.1",
    "@radix-ui/react-menubar": "^1.1.4",
    "@radix-ui/react-navigation-menu": "^1.2.3",
    "@radix-ui/react-popover": "^1.1.4",
    "@radix-ui/react-progress": "^1.1.1",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.2",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-separator": "^1.1.1",
    "@radix-ui/react-slider": "^1.2.1",
    "@radix-ui/react-slot": "^1.1.2",
    "@radix-ui/react-switch": "^1.1.2",
    "@radix-ui/react-tabs": "^1.1.2",
    "@radix-ui/react-toast": "^1.2.4",
    "@radix-ui/react-toggle": "^1.1.1",
    "@radix-ui/react-toggle-group": "^1.1.1",
    "@radix-ui/react-tooltip": "^1.1.6",
    
    "lucide-react": "^0.487.0",
    "react-day-picker": "^8.10.1",
    "date-fns": "^2.30.0",
    "react-hook-form": "^7.55.0",
    
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "sonner": "^2.0.3",
    "recharts": "^2.10.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.20",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "postcss": "^8.4.47",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0"
  }
}
```

---

## 🚀 Quick Setup Commands

### For Roo Code or New Project:

```bash
# Create new React + TypeScript + Vite project
npm create vite@latest American-airline -- --template react-ts

# Navigate to project
cd American-airline

# Install core dependencies
npm install react@^18.3.0 react-dom@^18.3.0

# Install Tailwind CSS v4
npm install tailwindcss@^4.0.0 autoprefixer postcss

# Install Radix UI components (all at once)
npm install @radix-ui/react-accordion@^1.2.3 \
  @radix-ui/react-alert-dialog@^1.1.4 \
  @radix-ui/react-aspect-ratio@^1.1.1 \
  @radix-ui/react-avatar@^1.1.2 \
  @radix-ui/react-checkbox@^1.1.3 \
  @radix-ui/react-collapsible@^1.1.2 \
  @radix-ui/react-context-menu@^2.2.4 \
  @radix-ui/react-dialog@^1.1.4 \
  @radix-ui/react-dropdown-menu@^2.1.4 \
  @radix-ui/react-hover-card@^1.1.4 \
  @radix-ui/react-label@^2.1.1 \
  @radix-ui/react-menubar@^1.1.4 \
  @radix-ui/react-navigation-menu@^1.2.3 \
  @radix-ui/react-popover@^1.1.4 \
  @radix-ui/react-progress@^1.1.1 \
  @radix-ui/react-radio-group@^1.2.3 \
  @radix-ui/react-scroll-area@^1.2.2 \
  @radix-ui/react-select@^2.1.4 \
  @radix-ui/react-separator@^1.1.1 \
  @radix-ui/react-slider@^1.2.1 \
  @radix-ui/react-slot@^1.1.2 \
  @radix-ui/react-switch@^1.1.2 \
  @radix-ui/react-tabs@^1.1.2 \
  @radix-ui/react-toast@^1.2.4 \
  @radix-ui/react-toggle@^1.1.1 \
  @radix-ui/react-toggle-group@^1.1.1 \
  @radix-ui/react-tooltip@^1.1.6

# Install icon library
npm install lucide-react@^0.487.0

# Install utility libraries
npm install class-variance-authority@^0.7.1 clsx@^2.1.0 tailwind-merge@^2.2.0

# Install date picker
npm install react-day-picker@^8.10.1 date-fns@^2.30.0

# Install form library
npm install react-hook-form@^7.55.0

# Install toast notifications
npm install sonner@^2.0.3

# Install charts (optional)
npm install recharts@^2.10.0

# Install dev dependencies
npm install -D @types/react@^18.3.0 @types/react-dom@^18.3.0 \
  typescript@^5.5.0 \
  @vitejs/plugin-react@^4.3.0 \
  eslint@^8.57.0
```

---

## 📝 Key Import Patterns

### Standard React Imports
```typescript
import { useState, useEffect } from 'react';
```

### Icon Imports
```typescript
import { Plane, User, Menu } from 'lucide-react';
```

### UI Component Imports (Internal)
```typescript
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardContent } from './components/ui/card';
```

### Radix UI Imports (in UI components)
```typescript
import * as React from "react";
import { Slot } from "@radix-ui/react-slot@1.1.2";
import { cva, type VariantProps } from "class-variance-authority@0.7.1";
```

### Date Picker Imports
```typescript
import { DayPicker } from "react-day-picker@8.10.1";
import { format } from "date-fns";
```

### Form Imports
```typescript
import { useForm } from "react-hook-form@7.55.0";
```

---

## ⚙️ Build & Development

### Development Server
```bash
npm run dev
# Runs on http://localhost:5173
```

### Production Build
```bash
npm run build
# Output to /dist folder
```

### Preview Production Build
```bash
npm run preview
```

---

## 🧪 Testing Stack

### Selenium Tests
- **Selenium IDE**: Chrome extension for recording/running tests
- **Python Selenium**: `selenium ^4.0.0`
- **WebDriver**: ChromeDriver (auto-managed)

Test files located in `/selenium_tests/`:
- `American_Tests.side` - Selenium IDE project file
- `test_airline_website.py` - Python test scripts
- Various documentation files

---

## 🎯 Summary Table

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | `^18.3.0` | Frontend framework |
| **TypeScript** | `^5.5.0` | Type safety |
| **Tailwind CSS** | `^4.0.0` | Styling framework |
| **Vite** | `^5.4.0` | Build tool |
| **Lucide React** | `^0.487.0` | Icon library |
| **Radix UI** | `^1.x.x` | Headless UI components |
| **React Day Picker** | `^8.10.1` | Date selection |
| **React Hook Form** | `^7.55.0` | Form management |
| **Date-fns** | `^2.30.0` | Date utilities |
| **Sonner** | `^2.0.3` | Toast notifications |
| **CVA** | `^0.7.1` | Component variants |
| **Tailwind Merge** | `^2.2.0` | Class merging |
| **Clsx** | `^2.1.0` | Conditional classes |

---

## 📌 Important Notes

1. **Tailwind v4**: Uses CSS-based configuration in `globals.css`, not traditional `tailwind.config.js`

2. **Version-Specific Imports**: Some libraries require version-specific imports:
   ```typescript
   // Correct
   import { Slot } from "@radix-ui/react-slot@1.1.2";
   import { useForm } from "react-hook-form@7.55.0";
   
   // Incorrect (will fail)
   import { Slot } from "@radix-ui/react-slot";
   ```

3. **Lucide React**: No version specification needed in imports:
   ```typescript
   import { Plane } from 'lucide-react';
   ```

4. **TypeScript**: All files use `.tsx` extension for React components

5. **CSS Variables**: Design tokens defined in `globals.css` as CSS custom properties

---

## 🎨 Color Scheme Override

**IMPORTANT**: This project uses **GREEN** as the primary color, not blue!

```css
/* Primary brand colors */
--primary-green: #10b981;  /* green-600 */
--dark-green: #059669;     /* green-700 */
--light-green: #d1fae5;    /* green-100 */
```

All UI components should use green variants for:
- Primary buttons
- Active navigation states
- Feature icons
- Links and hover states
- Success messages

---

**This document provides the complete tech stack for recreating the American airline website with exact versions and dependencies.**
