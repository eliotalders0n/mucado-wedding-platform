# Kamba Weddings Setup Guide

## Overview
This is a React-based wedding planning platform that combines Kamba's bridal styling expertise with Appfusion Studio's digital infrastructure.

## Technologies
- **React** (without TypeScript) - Latest version 19.x
- **Chakra UI** for design system with custom theme
- **React Router DOM** for navigation
- **Firebase** for authentication, Firestore database, storage, and hosting
- **Chart.js** for business projection visualization
- **QR Code Libraries** (react-qr-code, qrcode) for sharing functionality
- **HTML2Canvas** for QR code generation
- **Framer Motion** for animations
- **Testing Libraries** (@testing-library/react, jest-dom, user-event)

## Firebase Setup

### 1. Firebase Project Details
This project uses an existing Firebase project:
- **Project ID**: kamba-5ab4b
- **Auth Domain**: kamba-5ab4b.firebaseapp.com
- **Storage**: kamba-5ab4b.firebasestorage.app
- **Hosting URL**: kamba-5ab4b.web.app

To create a new project:
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and name it appropriately
3. Enable Google Analytics (optional)

### 2. Configure Firebase Services

#### Authentication
1. Go to Authentication → Sign-in method
2. Enable Email/Password provider
3. Configure guest access (no additional providers needed)

#### Firestore Database
1. Go to Firestore Database → Create database
2. Start in production mode or test mode
3. Choose your preferred region
4. Database will store:
   - User profiles and wedding data
   - Guest lists and RSVP information
   - Portal settings and access controls
   - Uploaded photos and media

#### Storage
1. Go to Storage → Get started
2. Use the default rules or customize based on `storage.rules`

#### Hosting
1. Go to Hosting → Get started
2. Install Firebase CLI: `npm install -g firebase-tools`
3. Login: `firebase login`
4. Initialize: `firebase init hosting`
5. Select existing project: kamba-5ab4b
6. Set public directory to: `build`
7. Configure as single-page app: Yes
8. Don't overwrite index.html

### Firebase Services Configuration

#### Firestore Security Rules
Configure Firestore rules to protect user data:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Wedding data accessible to owner and authorized guests
    match /weddings/{weddingId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

#### Storage Security Rules
Configure Storage rules for photo uploads:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /wedding-photos/{weddingId}/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 3. Environment Variables
Copy your Firebase config from Project Settings → General → Your apps → Firebase SDK snippet:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

Update `.env.local` with your actual Firebase configuration values.

## Development

### Installation
```bash
npm install
```

### Start Development Server
```bash
npm start
```

### Build for Production
```bash
npm run build
```

### Deploy to Firebase
```bash
firebase deploy
```

## Project Structure

### Key Directories
```
src/
├── components/
│   ├── Layout/          # Header, Footer, navigation
│   ├── ProtectedRoute.js # Route protection
│   └── WeddingSelector.js # Multi-wedding support
├── contexts/
│   ├── AuthContext.js   # User authentication
│   ├── WeddingContext.js # Wedding data management
│   └── GuestAuthContext.js # Guest portal auth
├── firebase/
│   ├── config.js        # Firebase configuration
│   ├── firestore.js     # Database operations
│   └── adminFirestore.js # Admin operations
├── pages/
│   ├── Auth/           # Login, Register
│   ├── Planning/       # Dashboard, Checklist, Budget, Guests, Portal Settings
│   ├── Portal/         # Guest portal with mobile-first design
│   ├── Admin/          # Admin functionality
│   ├── Projection.js   # Business projection tool
│   ├── ProjectionGuide.js # Projection tool guide
│   └── Home.js         # Landing page
└── theme/              # Chakra UI custom theme (black/gold)
```

### Core Features

1. **Planning Module** (✅ Completed)
   - Comprehensive Dashboard with real-time analytics
   - Wedding Details Management with modal forms
   - Multi-Wedding Support with context switching
   - Task/Checklist Management with progress tracking
   - Budget Tracker with categories and analysis
   - Guest List Manager with RSVP functionality
   - Portal Settings & QR Code Integration

2. **Mobile-First Guest Portal** (✅ Completed)
   - Instagram-Style Interface with touch optimization
   - Enhanced Guest Authentication (alphanumeric codes)
   - Camera Capture Priority for mobile users
   - Full-Screen Gallery with modern card viewing
   - Dynamic Menu Filtering based on permissions
   - Real-Time Settings Enforcement

3. **Business Analytics** (✅ Completed)
   - Advanced Projection Tool with 10 years historical data
   - Market Trend Analysis and seasonality modeling
   - Regional Market Support (Zambian pricing tiers)
   - Interactive Chart.js visualization
   - CSV Export functionality

4. **Future Enhancements** (🔮 Planned)
   - AI-driven styling suggestions
   - AR try-on features
   - Vendor marketplace integration

## Brand Identity

### Colors
- **Primary**: Black (#000000) - Authority and elegance
- **Secondary**: Gold (#d4af37) - Luxury and warmth
- **Background**: White with elegant grays
- **Accent**: Brand colors for interactive elements

### Fonts
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Branding
- **Primary**: Kamba Weddings (glamorous wedding authority)
- **Technology**: "Powered by Appfusion Studio" (digital infrastructure)

## Features Status

### ✅ Completed
- React project setup
- Chakra UI integration
- React Router configuration
- Firebase configuration files
- Authentication context
- Basic page structure
- Brand theme implementation

### 🚧 In Development (MVP)
- Task management system
- Budget tracking
- Guest list management
- QR code guest experience
- Photo upload functionality
- Album generation

### 🔮 Future Features
- Automated media collages
- Vendor marketplace
- AI-driven styling suggestions
- AR try-on features

## Deployment

### Firebase Hosting Commands
```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy

# View deployed site
firebase open hosting:site
```

## Mobile-First Development

### Design Principles
- **Touch Optimization**: Large touch targets, swipe gestures, smooth animations
- **Camera Priority**: Direct camera access as primary upload method for mobile users
- **Full-Screen Experience**: Immersive photo viewing with bottom metadata cards
- **Progressive Enhancement**: Enhanced desktop experience while prioritizing mobile
- **Performance**: Optimized image loading, lazy loading, and smooth transitions

### Guest Portal Features
- **Instagram-Style Interface**: Modern, card-based design with horizontal photo previews
- **Dynamic Navigation**: Permission-based menu filtering with professional locked states
- **Real-Time Enforcement**: Settings checked on page load and navigation without refresh
- **Responsive Design**: Desktop sidebar and mobile bottom navigation

### Development Commands

#### Linting and Type Checking
```bash
# Currently no specific lint/typecheck commands configured
# Check package.json scripts for available commands
npm run test          # Run test suite
```

#### Testing on Mobile
- Test on actual mobile devices for camera functionality
- Verify touch interactions and swipe navigation
- Check responsive design breakpoints
- Validate QR code scanning and generation

## Development Notes

### Code Conventions
- Use functional components with hooks
- Follow Chakra UI patterns for styling
- Maintain consistent black/gold color scheme
- Mobile-first responsive design approach
- Professional error handling and loading states

### Key Context Providers
- **AuthContext**: User authentication and wedding access
- **WeddingContext**: Wedding data and multi-wedding support
- **GuestAuthContext**: Guest portal authentication with multiple access methods

### Database Schema
- **Users Collection**: User profiles and authentication data
- **Weddings Collection**: Wedding details, settings, and portal configurations
- **Tasks/Budget/Guests Subcollections**: Planning module data
- **Photos Collection**: Guest uploaded photos organized by wedding

## Support
For technical issues, contact the Appfusion Studio development team.

## Additional Resources
- **CLAUDE.md**: Comprehensive project documentation and feature status
- **Firebase Console**: https://console.firebase.google.com/project/kamba-5ab4b
- **Deployed Site**: https://kamba-5ab4b.web.app