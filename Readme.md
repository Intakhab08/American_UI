# American Airline Website - Complete Asset Package for Roo Code

## 🎯 Project Overview
A comprehensive airline reservation and management website with flight search, booking, payment processing, check-in, and booking management capabilities. The design uses a **green color scheme** throughout.

---

## 🎨 Design System & Color Palette

### Primary Colors
```css
/* Main Brand Color - GREEN (not blue) */
Primary Green: #10b981 (or use green-600 in Tailwind)
Dark Green: #059669 (green-700)
Light Green: #d1fae5 (green-100)
Accent Green: #34d399 (green-400)

/* Background Colors */
Background: #ffffff (white)
Secondary Background: #f9fafb (gray-50)
Card Background: #ffffff (white)

/* Text Colors */
Primary Text: #111827 (gray-900)
Secondary Text: #6b7280 (gray-600)
Muted Text: #9ca3af (gray-400)
White Text: #ffffff (for dark backgrounds)

/* UI Element Colors */
Border: rgba(0, 0, 0, 0.1)
Input Background: #f3f4f6 (gray-100)
Destructive/Error: #ef4444 (red-500)
Success: #10b981 (green-500)

/* Footer */
Footer Background: #111827 (gray-900)
Footer Text: #9ca3af (gray-400)
Footer Links Hover: #ffffff
```

### Typography
```css
/* Font Sizes */
Base: 16px
Heading 1: 2xl (24px)
Heading 2: xl (20px)
Heading 3: lg (18px)
Heading 4: base (16px)
Paragraph: base (16px)
Small Text: sm (14px)

/* Font Weights */
Normal: 400
Medium: 500
Semibold: 600
Bold: 700

/* Line Height */
Standard: 1.5
```

### Border Radius
```css
Default: 0.625rem (10px)
Small: calc(0.625rem - 4px)
Medium: calc(0.625rem - 2px)
Large: 0.625rem
Extra Large: calc(0.625rem + 4px)
```

---

## 📐 Layout Structure

### Navigation Bar (Navbar)
- **Position**: Sticky at top (z-index: 50)
- **Height**: 64px (h-16)
- **Background**: White with shadow
- **Logo**: Plane icon + "American" text in green-600
- **Desktop Menu Items**:
  - Book Flight
  - Manage Booking
  - Check-in
  - Sign In button (outline variant)
- **Mobile**: Hamburger menu with slide-down navigation
- **Color**: Active/hover states use green-600

### Hero Section (Homepage Only)
- **Height**: 500px
- **Background**: Gradient from green-600 to green-800
- **Overlay**: Airplane background image with 20% opacity
- **Content**: 
  - Centered heading: "Book Your Next Adventure"
  - Subtitle: "Find the best flights at unbeatable prices. Your journey begins here."
  - Text colors: White with green-100 for subtitle

### Search Form
- **Position**: Overlays hero section with -mt-24 (negative margin)
- **Container**: White card with shadow
- **Max Width**: 5xl (1024px)
- **Elements**:
  - Radio buttons for trip type (Round Trip, One Way, Multi-City)
  - Input fields with icons (MapPin, Calendar, Users)
  - Date pickers
  - Passenger and class dropdowns
  - Green search button with Search icon

### Features Section (Homepage Only)
- **Grid**: 4 columns on desktop, 1 column on mobile
- **Cards**: White background with padding
- **Icons**: 
  - Globe (Wide Network)
  - Shield (Secure Booking)
  - Clock (24/7 Support)
  - Plane (Best Prices)
- **Icon Style**: Green-600 icon in green-100 circular background

### Footer
- **Background**: gray-900 (dark)
- **Layout**: 4-column grid on desktop
- **Sections**:
  1. Company info with logo
  2. Quick Links (About, Careers, Press, Blog)
  3. Support (Help Center, Contact, Travel Alerts, FAQs)
  4. Legal (Terms, Privacy, Cookie Policy, Accessibility)
- **Text Color**: gray-400 with white hover
- **Bottom Bar**: Copyright notice with border-top

---

## 🖼️ Image Assets

### Hero Background Image
- **Source**: Unsplash
- **Query**: "airplane sky travel"
- **URL**: `https://images.unsplash.com/photo-1715526239919-af51497b77e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwbGFuZSUyMHNreSUyMHRyYXZlbHxlbnwxfHx8fDE3NjIwMTM3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080`
- **Usage**: Full-width background with 20% opacity overlay
- **Alt text**: "Airplane in sky"

### Placeholder Images
For any additional images needed, use Unsplash with these search terms:
- Airplane interior: "airplane cabin interior"
- Boarding pass: "boarding pass ticket"
- Airport: "modern airport terminal"
- Travel destinations: "city skyline travel"
- Customer service: "airline customer service"

---

## 🎯 Icons (Lucide React)

All icons from `lucide-react` package:

```javascript
import {
  Plane,           // Logo, features
  User,            // Sign in
  Menu,            // Mobile menu
  MapPin,          // Location inputs
  Calendar,        // Date pickers
  Users,           // Passengers
  Search,          // Search button
  ArrowRight,      // Navigation arrows
  Shield,          // Security feature
  Clock,           // Support feature
  Globe,           // Network feature
  X,               // Close buttons
  Check,           // Checkmarks
  AlertCircle,     // Alerts
  CreditCard,      // Payment
  FileText,        // Booking details
  Download,        // Download boarding pass
  Printer,         // Print boarding pass
  ChevronDown,     // Dropdowns
  ChevronLeft,     // Back navigation
  ChevronRight     // Forward navigation
} from 'lucide-react';
```

**Icon Sizing**:
- Small: h-4 w-4
- Medium: h-6 w-6
- Large: h-8 w-8

**Icon Colors**:
- Primary: text-green-600
- Secondary: text-gray-600
- Light: text-gray-400
- On dark: text-white

---

## 🧩 Component Breakdown

### 1. Main Application Pages

#### Homepage (`/`)
- Hero section with search form overlay
- Features grid (4 cards)
- Navigation bar
- Footer

#### Flight Results (`/results`)
- Search summary bar
- Filter sidebar (price, airlines, departure time)
- Flight cards with details
- Sort options
- Pagination

#### Booking Form (`/booking`)
- Selected flight summary
- Passenger information forms (name, DOB, passport)
- Contact details
- Payment form (card details)
- Terms checkbox
- Confirm booking button

#### Booking Confirmation (`/confirmation`)
- Success message with checkmark icon
- Booking reference number (6-digit alphanumeric)
- Flight details summary
- Passenger information
- Payment confirmation
- Download/Email options
- "Book Another Flight" button

#### Manage Booking (`/manage`)
- Search booking form (booking ID + last name)
- Booking details display
- Options: Modify, Cancel, View Details
- Booking status (Confirmed, Cancelled)

#### Check-in (`/checkin`)
- Booking lookup form
- Passenger selection for check-in
- Seat selection
- Boarding pass generation
- Download/Print boarding pass
- QR code display

### 2. Footer Pages

All footer pages follow this structure:
- **Layout**: Centered content, max-width container
- **Header**: Large heading with icon
- **Content**: Sections with h2/h3 headings and paragraphs
- **Styling**: White background, gray text, green accents

Pages needed:
- About Us
- Careers
- Press
- Blog
- Help Center
- Contact Us
- Travel Alerts
- FAQs
- Terms of Service
- Privacy Policy
- Cookie Policy
- Accessibility

---

## 📦 Required Components & UI Elements

### Form Components
```
- Input fields (text, email, tel, date)
- Select dropdowns
- Radio buttons
- Checkboxes
- Buttons (primary, secondary, outline, ghost)
- Labels
- Date pickers
- Error messages
```

### Display Components
```
- Cards
- Badges
- Alerts
- Dialog/Modal
- Tabs
- Accordion
- Table (for booking details)
- Separator lines
```

### Navigation Components
```
- Navigation bar
- Breadcrumbs
- Pagination
- Tabs
```

---

## 🎨 Tailwind CSS Classes Reference

### Key Classes Used

**Background Colors**:
- `bg-white`, `bg-gray-50`, `bg-gray-100`, `bg-gray-900`
- `bg-green-600`, `bg-green-700`, `bg-green-100`

**Text Colors**:
- `text-gray-900`, `text-gray-700`, `text-gray-600`, `text-gray-400`
- `text-green-600`, `text-white`

**Spacing**:
- Padding: `p-4`, `p-6`, `px-4`, `py-2`, `py-8`, `py-16`
- Margin: `mb-4`, `mt-16`, `-mt-24`
- Gap: `gap-2`, `gap-4`, `gap-6`, `gap-8`

**Layout**:
- `flex`, `grid`, `grid-cols-1`, `md:grid-cols-4`
- `items-center`, `justify-between`, `justify-center`
- `max-w-7xl`, `max-w-5xl`, `mx-auto`

**Responsive**:
- `sm:`, `md:`, `lg:` prefixes for breakpoints

**Effects**:
- `shadow-sm`, `shadow-md`, `shadow-lg`
- `hover:text-green-600`, `hover:bg-gray-50`
- `transition-colors`, `transition-all`
- `rounded`, `rounded-lg`, `rounded-full`

**Positioning**:
- `sticky`, `top-0`, `relative`, `absolute`
- `z-50`, `z-10`

---

## 📱 Responsive Behavior

### Breakpoints
```css
sm: 640px   (small devices)
md: 768px   (tablets)
lg: 1024px  (desktops)
xl: 1280px  (large desktops)
```

### Mobile Adaptations
- Navigation: Hamburger menu
- Hero height: Reduce to 400px
- Grid layouts: Stack to single column
- Search form: Stack fields vertically
- Footer: Stack columns
- Font sizes: Slightly smaller on mobile

---

## 🔧 Functionality Requirements

### Flight Search
- Trip type selection (Round trip, One way, Multi-city)
- Origin and destination inputs (autocomplete suggested)
- Date pickers (departure and return)
- Passenger count selector (1-9)
- Class selection (Economy, Premium Economy, Business, First)
- Search validation
- Mock flight results generation

### Flight Results
- Display 8-12 mock flights
- Each flight shows:
  - Airline name and logo placeholder
  - Flight number
  - Departure/arrival times
  - Duration
  - Stops (non-stop, 1 stop, 2+ stops)
  - Price per person
  - Select button
- Filters: Price range, airlines, departure time, stops
- Sort: Price (low to high), duration, departure time

### Booking Form
- Passenger information (first name, last name, DOB, passport)
- Contact details (email, phone)
- Payment form:
  - Card number (16 digits)
  - Expiry date (MM/YY)
  - CVV (3 digits)
  - Cardholder name
- Terms and conditions checkbox
- Form validation
- Generate booking reference (6 characters, e.g., "ABC123")

### Booking Confirmation
- Display booking reference
- Show flight summary
- List passenger details
- Show payment amount
- Email confirmation option
- Download booking PDF option
- Social sharing buttons

### Manage Booking
- Lookup by booking reference + last name
- Display booking details
- Allow modifications (if status is Confirmed)
- Cancel booking option
- Refund information display

### Check-in
- Lookup by booking reference + last name
- List passengers
- Seat selection interface (mock seat map)
- Generate boarding pass with:
  - QR code
  - Passenger name
  - Flight details
  - Gate number
  - Boarding time
  - Seat number
- Download/Print options

---

## 💾 Mock Data Examples

### Sample Flight Data
```javascript
{
  id: "FL001",
  airline: "American",
  flightNumber: "SW 1234",
  from: "New York (JFK)",
  to: "London (LHR)",
  departureTime: "10:30 AM",
  arrivalTime: "10:45 PM",
  duration: "7h 15m",
  stops: 0,
  price: 450,
  class: "Economy",
  date: "2025-03-15"
}
```

### Sample Booking Data
```javascript
{
  bookingId: "ABC123",
  status: "Confirmed",
  passenger: {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "+1234567890"
  },
  flight: {
    // flight data
  },
  payment: {
    amount: 450,
    method: "Credit Card",
    last4: "4242"
  },
  createdAt: "2025-02-10"
}
```

---

## 🎬 Animations & Interactions

### Hover Effects
- Buttons: Slight scale or color change
- Cards: Elevation increase (shadow)
- Links: Color transition to green
- Icons: Subtle rotation or scale

### Transitions
- Use `transition-colors` for color changes
- Use `transition-all` for multiple properties
- Duration: 200-300ms

### Loading States
- Skeleton loaders for flight results
- Spinner for form submissions
- Progress indicators for multi-step forms

---

## 📝 Content Examples

### Hero Section
**Heading**: "Book Your Next Adventure"
**Subheading**: "Find the best flights at unbeatable prices. Your journey begins here."

### Features
1. **Wide Network**: "Access to 1000+ destinations worldwide"
2. **Secure Booking**: "Safe and encrypted payment process"
3. **24/7 Support**: "Round the clock customer service"
4. **Best Prices**: "Competitive fares guaranteed"

### Footer Company Description
"Your trusted partner for air travel worldwide."

---

## 🚀 Implementation Instructions for Roo Code

### Step 1: Setup
```bash
Create a new React + Tailwind CSS project
Install required dependencies:
- lucide-react (for icons)
- date-fns (for date handling)
- react-hook-form (for forms - optional)
```

### Step 2: Color Configuration
Replace any blue colors with green:
- Use `green-600` as primary brand color
- Use `green-100` for light backgrounds
- Use `green-700`/`green-800` for dark variants

### Step 3: Component Structure
```
src/
├── components/
│   ├── Navbar.tsx
│   ├── FlightSearch.tsx
│   ├── FlightResults.tsx
│   ├── BookingForm.tsx
│   ├── BookingConfirmation.tsx
│   ├── ManageBooking.tsx
│   ├── CheckIn.tsx
│   ├── pages/
│   │   ├── AboutUs.tsx
│   │   ├── Careers.tsx
│   │   └── ... (all footer pages)
│   └── ui/
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── ... (all UI components)
├── App.tsx
└── styles/
    └── globals.css
```

### Step 4: Key Features to Implement
1. ✅ Responsive navigation with mobile menu
2. ✅ Hero section with background image
3. ✅ Flight search form with validation
4. ✅ Mock flight results with filters
5. ✅ Multi-step booking flow
6. ✅ Form validation throughout
7. ✅ Booking management
8. ✅ Check-in with boarding pass
9. ✅ All footer pages functional
10. ✅ Consistent green color scheme

### Step 5: State Management
Use React hooks (useState, useEffect) or Context API for:
- Current view/page
- Search data
- Selected flight
- Booking information
- Saved bookings

---

## 🎯 Final Checklist

- [ ] All pages render correctly
- [ ] Navigation works between all pages
- [ ] Search form validates input
- [ ] Flight results display properly
- [ ] Booking flow completes
- [ ] Confirmation generates booking ID
- [ ] Manage booking lookup works
- [ ] Check-in generates boarding pass
- [ ] All footer links functional
- [ ] Mobile responsive
- [ ] Green color scheme throughout
- [ ] All icons display correctly
- [ ] Forms validate properly
- [ ] Error states handled
- [ ] Loading states shown

---

## 📸 Visual Reference

### Color Swatch
```
Green Primary: ███ #10b981
Green Dark:    ███ #059669
Green Light:   ███ #d1fae5
Gray Dark:     ███ #111827
Gray Medium:   ███ #6b7280
Gray Light:    ███ #f3f4f6
White:         ███ #ffffff
```

### Component Hierarchy
```
App
├── Navbar
├── Hero Section (conditional)
│   └── FlightSearch
├── Features (conditional)
├── Main Content
│   ├── FlightResults
│   ├── BookingForm
│   ├── BookingConfirmation
│   ├── ManageBooking
│   ├── CheckIn
│   └── Footer Pages
└── Footer
    ├── Company Info
    ├── Quick Links
    ├── Support
    └── Legal
```

---

## 🎨 Design Notes

1. **Consistency**: Use the same spacing, colors, and typography throughout
2. **Accessibility**: Ensure proper contrast ratios, ARIA labels, keyboard navigation
3. **Performance**: Lazy load images, optimize renders
4. **User Experience**: Clear error messages, loading indicators, success states
5. **Visual Hierarchy**: Use size, weight, and color to guide users

---

## 📞 Support Information

For the Contact Us page, use:
- **Email**: support@American.com
- **Phone**: +1 (800) 123-4567
- **Address**: 123 Aviation Blvd, Sky City, SC 12345
- **Hours**: 24/7 Customer Support

---

## 🎓 Additional Resources

### Recommended Libraries
- **React**: ^18.0.0
- **Tailwind CSS**: ^4.0.0
- **Lucide React**: ^0.300.0
- **Date-fns**: ^2.30.0 (for date formatting)

### Tailwind Config (if needed)
```javascript
// Most configs are in globals.css using CSS variables
// Tailwind v4 uses CSS-based configuration
```

---

## ✨ Pro Tips for Roo Code

1. **Start with the layout**: Build navbar, hero, footer first
2. **Use component composition**: Break down into small, reusable components
3. **Mock data early**: Create sample flight/booking data before building UI
4. **Mobile-first**: Start with mobile layout, then enhance for desktop
5. **Consistent spacing**: Use Tailwind's spacing scale (4, 6, 8, 12, 16)
6. **Test flows**: Ensure complete user journey from search to confirmation
7. **Validation**: Add form validation early to avoid issues later
8. **Loading states**: Show spinners/skeletons for better UX
9. **Error handling**: Display helpful error messages
10. **Green everywhere**: Double-check all blue colors are changed to green

---

**This document contains everything needed to recreate the exact American airline website UI using React and Tailwind CSS. Simply provide this entire document to Roo Code with the instruction: "Create an airline reservation website exactly matching this specification."**
