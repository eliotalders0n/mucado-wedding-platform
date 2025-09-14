# CLAUDE.md - Kamba Weddings Project

## Project Overview
Kamba Weddings is a comprehensive React-based wedding planning platform combining Kamba's bridal styling expertise with Appfusion Studio's digital infrastructure.

## Key Technologies
- **Frontend**: React (no TypeScript), Chakra UI, React Router DOM
- **Backend**: Firebase (Auth, Storage, Hosting)
- **Styling**: Custom Chakra UI theme (white, black, gold color scheme)

## Development Commands

### Start Development Server
```bash
npm start
```

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm test
```

### Lint Code (if configured)
```bash
npm run lint
```

### Type Check (if configured)
```bash
npm run typecheck
```

## Firebase Commands

### Deploy to Firebase Hosting
```bash
firebase deploy
```

### Initialize Firebase (if needed)
```bash
firebase init
```

### Login to Firebase CLI
```bash
firebase login
```

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.js          # Main navigation header
│   │   └── Footer.js          # Site footer with branding
│   ├── ProtectedRoute.js      # Route protection component
│   └── WeddingSelector.js     # Wedding selection component
├── contexts/
│   ├── AuthContext.js         # Firebase authentication context
│   ├── WeddingContext.js      # Wedding data management context
│   └── GuestAuthContext.js    # Guest portal authentication
├── firebase/
│   ├── config.js              # Firebase configuration
│   └── firestore.js           # Firestore database operations
├── pages/
│   ├── Auth/
│   │   ├── Login.js           # User login page
│   │   └── Register.js        # User registration page
│   ├── Planning/
│   │   ├── index.js           # Planning routes
│   │   ├── PlanningDashboard.js  # Main planning dashboard with stats
│   │   ├── PlanningLayout.js  # Planning page layout wrapper
│   │   ├── Sidebar.js         # Planning navigation sidebar
│   │   ├── Checklist.js       # Wedding checklist with tasks
│   │   ├── Budget.js          # Budget tracker with categories
│   │   └── GuestList.js       # Guest management with RSVP
│   ├── Portal/
│   │   ├── index.js           # Portal routes
│   │   ├── PortalLayout.js    # Guest portal layout
│   │   ├── PortalSidebar.js   # Portal navigation
│   │   ├── PortalMobileNav.js # Mobile navigation for portal
│   │   ├── WeddingPortalLogin.js # Guest portal authentication
│   │   ├── GuestExperience.js # QR code guest experience
│   │   ├── WeddingAlbum.js    # Post-wedding memories
│   │   ├── Gallery.js         # Photo gallery for guests
│   │   ├── Uploads.js         # Photo upload functionality
│   │   └── Timeline.js        # Live wedding timeline
│   └── Home.js                # Landing page
└── theme/
    └── index.js               # Chakra UI custom theme
```

## Key Features Status

### ✅ Completed
- React project setup with dependencies
- Firebase configuration (Auth, Storage, Hosting, Firestore)
- Chakra UI integration with custom theme
- React Router setup with all routes
- Authentication context and pages (Login/Register)
- Main navigation and layout components
- Landing page with brand identity
- **Planning Module**:
  - Comprehensive planning dashboard with real-time stats
  - Wedding context for multi-wedding support
  - Wedding selector component
  - Task/Checklist management system (implemented)
  - Budget tracker with categories (implemented)
  - Guest list with RSVP functionality (implemented)
  - Protected routes for authenticated users
- **Guest Portal Module**:
  - Guest authentication system
  - Portal layout with responsive navigation
  - Photo gallery functionality
  - Photo upload system for guests
  - Live wedding timeline
  - QR code guest experience
  - Wedding album viewing
- **Firebase Integration**:
  - Firestore database operations
  - Real-time data synchronization
  - User and guest authentication
  - File storage for photos

### 🚧 Features in Progress
- **Planning Module**:
  - Budget export functionality
  - Advanced task categorization and deadlines
  - Vendor management integration
- **Event Module**:
  - QR code generation and scanning (UI complete)
  - Real-time guest check-in system
  - Live event notifications
- **Post-Wedding Module**:
  - Automated album generation from uploaded photos
  - Thank-you note generator with templates
  - Wedding memory compilation

### 🔮 Future Features
- Vendor marketplace integration
- AI-driven styling suggestions
- AR try-on features for bridal wear
- Automated media collages and highlight reels

## Brand Identity

### Color Scheme
- **Primary**: Black (#000000) - Authority and elegance
- **Secondary**: Gold (#d4af37) - Luxury and warmth
- **Background**: White with elegant grays

### Typography
- **Headings**: Playfair Display (serif) - Elegant and sophisticated
- **Body**: Inter (sans-serif) - Clean and readable

### Brand Positioning
- **Primary Brand**: Kamba Weddings (glamorous wedding authority)
- **Technology Partner**: "Powered by Appfusion Studio" (digital infrastructure)

## Environment Variables
Located in `.env.local`:
- Firebase API credentials
- Project configuration

## Firebase Project Details
- **Project ID**: kamba-5ab4b
- **Auth Domain**: kamba-5ab4b.firebaseapp.com
- **Storage**: kamba-5ab4b.firebasestorage.app
- **Firestore**: Real-time database for wedding data
- **Hosting**: kamba-5ab4b.web.app

### Firebase Services Enabled
- **Authentication**: Email/Password, Guest access
- **Firestore Database**: Real-time wedding data storage
- **Storage**: Photo and file uploads
- **Hosting**: Static site deployment

## Development Notes

### Code Conventions
- Use functional components with hooks
- Follow Chakra UI patterns for styling
- Maintain consistent color scheme usage
- Use React Router for navigation
- Firebase for all backend services

### Key Context Providers
- **AuthContext**: Manages user authentication state
- **WeddingContext**: Handles wedding data, multi-wedding support, and CRUD operations
- **GuestAuthContext**: Manages guest portal authentication and access

### Core Components
- **ProtectedRoute**: Ensures authentication before accessing planning features
- **WeddingSelector**: Dropdown component for switching between multiple weddings
- **Layout Components**: Header, Footer, and specialized layouts for Planning and Portal

### Database Schema
- **Users Collection**: User profiles and authentication data
- **Weddings Collection**: Wedding details, settings, and metadata
- **Tasks Subcollection**: Wedding planning tasks and checklists
- **Budget Subcollection**: Budget items and expense tracking
- **Guests Subcollection**: Guest lists and RSVP management
- **Photos Collection**: Guest uploaded photos organized by wedding

### Testing
- Test authentication flows
- Verify Firebase integration
- Check responsive design on mobile
- Validate form submissions

### Deployment
1. Build project: `npm run build`
2. Deploy to Firebase: `firebase deploy`
3. Verify deployment at Firebase hosting URL

## Support & Development
For technical development and feature implementation, reference this document and the SETUP.md guide.