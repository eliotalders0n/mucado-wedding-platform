# Kamba Weddings Setup Guide

## Overview
This is a React-based wedding planning platform that combines Kamba's bridal styling expertise with Appfusion Studio's digital infrastructure.

## Technologies
- **React** (without TypeScript)
- **Chakra UI** for design system
- **React Router DOM** for navigation
- **Firebase** for authentication, storage, and hosting

## Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and name it "kamba-weddings"
3. Enable Google Analytics (optional)

### 2. Configure Firebase Services

#### Authentication
1. Go to Authentication → Sign-in method
2. Enable Email/Password provider
3. Optionally enable Google sign-in

#### Storage
1. Go to Storage → Get started
2. Use the default rules or customize based on `storage.rules`

#### Hosting
1. Go to Hosting → Get started
2. Install Firebase CLI: `npm install -g firebase-tools`
3. Login: `firebase login`
4. Initialize: `firebase init hosting`
5. Select existing project: kamba-weddings
6. Set public directory to: `build`
7. Configure as single-page app: Yes
8. Don't overwrite index.html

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
│   └── Layout/          # Header, Footer
├── contexts/            # AuthContext
├── firebase/            # Firebase configuration
├── pages/
│   ├── Auth/           # Login, Register
│   ├── Planning/       # Dashboard, Checklist, Budget, Guests
│   └── ...             # Other main pages
└── theme/              # Chakra UI theme customization
```

### MVP Modules

1. **Planning Module** (Lean MVP)
   - Checklist / Task Manager
   - Budget Tracker (categories, totals, PDF/Excel export)
   - Guest List Manager (RSVP tracking)

2. **Event Module**
   - QR code check-in & digital program
   - Live timeline & updates
   - Guest photo uploads

3. **Post-Wedding Module**
   - Collage & Album Generation
   - Thank-You Notes Generator
   - Data Archive for couple

## Brand Identity

### Colors
- **Primary Brand**: Pink (#ec4899)
- **Secondary Gold**: Gold (#d4af37)
- **Elegant Gray**: Neutral tones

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

## Support
For technical issues, contact the Appfusion Studio development team.