# CLAUDE.md - Kamba Weddings Project

## Project Overview
Kamba Weddings is a comprehensive React-based wedding planning platform combining Kamba's bridal styling expertise with Appfusion Studio's digital infrastructure. Features mobile-first design, QR code sharing, and granular portal access controls.

## Key Technologies
- **Frontend**: React (no TypeScript), Chakra UI, React Router DOM
- **Backend**: Firebase (Auth, Storage, Hosting, Firestore)
- **Styling**: Custom Chakra UI theme (white, black, gold color scheme)
- **QR Code**: react-qr-code, qrcode libraries for sharing functionality
- **Mobile-First**: Instagram-style interface with touch-optimized interactions
- **Business Analytics**: Chart.js for projection visualization, historical data modeling
- **Financial Modeling**: Advanced projection tool with real market data integration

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

## Git & GitHub Workflow

### ⚠️ IMPORTANT: Pre-Push Checklist

**ALWAYS update CHANGELOG.md before pushing to GitHub!**

#### Step-by-Step Push Process:

1. **Update CHANGELOG.md**
   ```bash
   # Open CHANGELOG.md and add your changes under the appropriate section
   # Follow the existing format with date, version, and categorized changes
   ```

2. **Stage All Changes**
   ```bash
   git add .
   ```

3. **Commit with Descriptive Message**
   ```bash
   git commit -m "Your descriptive commit message

   🤖 Generated with [Claude Code](https://claude.com/claude-code)

   Co-Authored-By: Claude <noreply@anthropic.com>"
   ```

4. **Push to Remote**
   ```bash
   git push
   ```

### CHANGELOG.md Format

Follow this structure when adding entries:

```markdown
## [Date] - YYYY-MM-DD

### Added
- New feature or functionality
- New component or page

### Changed
- Modified existing feature
- Updated configuration or settings

### Fixed
- Bug fixes
- Security patches
- Permission issues

### Removed
- Deprecated features
- Unused code

### Security
- Security-related changes
- Permission updates
- Authentication improvements
```

### Example CHANGELOG Entry:

```markdown
## 2025-10-16

### Added
- Real-time permission updates in RBACContext
- Invitation management permissions to RBAC system
- Timeline management permissions to role definitions

### Changed
- RBACContext now uses Firestore listeners instead of one-time fetches
- Permission changes by super admins now take effect immediately

### Fixed
- Guest portal permission errors for timeline access
- Public invitation viewing without authentication

### Security
- Added Firestore rules for invitations subcollection
- Added Firestore rules for timeline subcollection
- Comprehensive RBAC audit and alignment with Firestore rules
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
│   │   ├── PlanningDashboard.js  # Enhanced dashboard with wedding details management
│   │   ├── PlanningLayout.js  # Planning page layout wrapper
│   │   ├── Sidebar.js         # Planning navigation sidebar
│   │   ├── Checklist.js       # Wedding checklist with tasks
│   │   ├── Budget.js          # Budget tracker with categories
│   │   ├── GuestList.js       # Guest management with RSVP
│   │   └── PortalSettings.js  # Portal access control & QR code generation
│   ├── Portal/
│   │   ├── index.js           # Portal routes with wedding-specific URLs
│   │   ├── PortalLayout.js    # Guest portal layout
│   │   ├── PortalSidebar.js   # Portal navigation with dynamic filtering
│   │   ├── PortalBottomNav.js # Mobile navigation with permission-based filtering
│   │   ├── PortalMobileNav.js # Mobile top navigation
│   │   ├── WeddingPortalLogin.js # Enhanced guest authentication with alphanumeric codes
│   │   ├── GuestExperience.js # QR code guest experience
│   │   ├── WeddingAlbum.js    # Post-wedding memories with access controls
│   │   ├── Gallery.js         # Mobile-first photo gallery with full-screen viewing
│   │   ├── Uploads.js         # Instagram-style camera capture & upload interface
│   │   └── Timeline.js        # Live wedding timeline
│   ├── Projection.js          # Advanced business projection tool with historical data
│   ├── ProjectionGuide.js     # Comprehensive guide for projection tool usage
│   └── Home.js                # Landing page
└── theme/
    └── index.js               # Chakra UI custom theme
```

## Key Features Status

### ✅ Completed - Core Platform
- React project setup with dependencies
- Firebase configuration (Auth, Storage, Hosting, Firestore)
- Chakra UI integration with custom theme
- React Router setup with all routes
- Authentication context and pages (Login/Register)
- Main navigation and layout components
- Landing page with brand identity

### ✅ Completed - Enhanced Planning Module
- **Comprehensive Planning Dashboard** with real-time stats and analytics
- **Wedding Details Management** - Direct editing from dashboard with modal forms
- **Multi-Wedding Support** with wedding context and selector component
- **Task/Checklist Management** with completion tracking and progress indicators
- **Budget Tracker** with categories, actual vs planned spending analysis
- **Guest List Management** with RSVP functionality and status tracking
- **Protected Routes** ensuring authentication before accessing planning features
- **Portal Settings & QR Code Integration**:
  - Dynamic QR code generation for wedding-specific portal URLs
  - Downloadable QR codes with couple names in filename
  - Native share functionality with clipboard fallback
  - Comprehensive portal access controls with real-time enforcement

### ✅ Completed - Mobile-First Guest Portal
- **Instagram-Style Interface** with modern, touch-optimized design
- **Enhanced Guest Authentication**:
  - Alphanumeric access codes (not just 6-digit PINs)
  - Case-insensitive validation with robust error handling
  - Multiple login methods (access code, guest list verification, invitation tokens)
  - Dynamic wedding information loading with portal status checks
- **Mobile-First Photo Experience**:
  - **Camera Capture Priority** - Primary action for mobile users
  - **Instagram-Style Uploads** with horizontal photo previews
  - **Full-Screen Gallery** with modern card-based photo viewing
  - **Touch-Friendly Interactions** with smooth animations and swipe navigation
- **Advanced Portal Navigation**:
  - **Dynamic Menu Filtering** based on wedding settings and permissions
  - **Responsive Design** with desktop sidebar and mobile bottom navigation
  - **Permission-Based Access** with professional locked states
- **Portal Access Controls**:
  - **Granular Permission Enforcement** for uploads and photo viewing
  - **Real-Time Settings Checks** without page refresh requirements
  - **Professional Disabled States** with lock icons and helpful messaging
  - **Alternative Navigation Suggestions** when features are restricted

### ✅ Completed - Firebase Integration
- **Firestore Database Operations** with real-time data synchronization
- **User and Guest Authentication** with multiple access methods
- **File Storage for Photos** with organized wedding-specific paths
- **Portal Settings Enforcement** with dynamic permission loading
- **Wedding-Specific URL Structure** (`/portal/{weddingId}`) for direct access

### ✅ Completed - Advanced Business Projection Tool
- **Historical Data Integration**: 10 years of wedding industry data (2014-2023)
- **Market Trend Analysis**: Incorporates 35% marriage decline and COVID-19 impact
- **Accurate Seasonality Modeling**: Sep-Dec peak, Mar-Apr secondary based on real data
- **Regional Market Support**: Zambian pricing tiers (Lusaka, Siavonga, Livingstone)
- **Volatility Modeling**: Economic disruption scenarios and recovery patterns
- **Interactive Visualization**: Chart.js dual-axis charts with profit analysis
- **Comprehensive Guide**: Step-by-step documentation with use cases and best practices
- **CSV Export**: Detailed financial projections with summary metrics

### ✅ Completed - Portal Settings Control Matrix
| Setting | Controls | Implementation |
|---------|----------|----------------|
| `portalEnabled` | Overall portal access | Login page blocking with status messages |
| `guestCodeRequired` | Authentication method | Dynamic tab display in login interface |
| `allowPhotoUploads` | Upload functionality | Page-level blocking + navigation hiding |
| `allowPhotoViewing` | Gallery/album access | Page-level blocking + navigation hiding |

### 🚧 Features in Progress
- **Planning Module Enhancements**:
  - Advanced task categorization with deadlines and priorities
  - Budget export functionality (PDF/CSV)
  - Vendor management integration with contact tracking
- **Event Day Features**:
  - Real-time guest check-in system with QR code scanning
  - Live event notifications and updates
  - Guest interaction tracking and analytics
- **Post-Wedding Features**:
  - Automated album generation from uploaded photos
  - Thank-you note generator with customizable templates
  - Wedding memory compilation and sharing tools

### 🔮 Future Features
- **AI-Powered Enhancements**:
  - AI-driven styling suggestions based on preferences
  - Automated photo categorization and tagging
  - Smart timeline generation based on wedding details
- **Advanced Integrations**:
  - Vendor marketplace with booking capabilities
  - Payment processing for services and deposits
  - Social media integration for automatic sharing
- **AR/VR Features**:
  - AR try-on features for bridal wear
  - Virtual venue tours and planning
  - 360° photo/video integration

## Brand Identity

### Color Scheme
- **Primary**: Black (#000000) - Authority and elegance
- **Secondary**: Gold (#d4af37) - Luxury and warmth
- **Background**: White with elegant grays
- **Accent**: Brand colors for interactive elements

### Typography
- **Headings**: Playfair Display (serif) - Elegant and sophisticated
- **Body**: Inter (sans-serif) - Clean and readable
- **Mobile-Optimized**: Large touch targets and readable font sizes

### Brand Positioning
- **Primary Brand**: Kamba Weddings (glamorous wedding authority)
- **Technology Partner**: "Powered by Appfusion Studio" (digital infrastructure)
- **Design Philosophy**: Mobile-first, Instagram-inspired, professional elegance

## Environment Variables
Located in `.env.local`:
- Firebase API credentials
- Project configuration
- QR code generation settings

## Firebase Project Details
- **Project ID**: kamba-5ab4b
- **Auth Domain**: kamba-5ab4b.firebaseapp.com
- **Storage**: kamba-5ab4b.firebasestorage.app
- **Firestore**: Real-time database for wedding data
- **Hosting**: kamba-5ab4b.web.app

### Firebase Services Enabled
- **Authentication**: Email/Password, Guest access with alphanumeric codes
- **Firestore Database**: Real-time wedding data storage with permission controls
- **Storage**: Organized photo and file uploads with wedding-specific paths
- **Hosting**: Static site deployment with custom domain support

## Development Notes

### Code Conventions
- Use functional components with hooks
- Follow Chakra UI patterns for styling
- Maintain consistent color scheme usage
- Use React Router for navigation
- Firebase for all backend services
- Mobile-first responsive design approach
- Professional error handling and loading states

### Key Context Providers
- **AuthContext**: Manages user authentication state and wedding access
- **WeddingContext**: Handles wedding data, multi-wedding support, and CRUD operations
- **GuestAuthContext**: Manages guest portal authentication with multiple access methods

### Core Components
- **ProtectedRoute**: Ensures authentication before accessing planning features
- **WeddingSelector**: Dropdown component for switching between multiple weddings
- **Layout Components**: Header, Footer, and specialized layouts for Planning and Portal
- **Permission Components**: Dynamic navigation and page-level access controls

### Enhanced Database Schema
- **Users Collection**: User profiles and authentication data
- **Weddings Collection**: Wedding details, settings, and portal configurations
  - `portalEnabled`: Boolean controlling overall portal access
  - `guestCodeRequired`: Boolean requiring access code authentication
  - `allowPhotoUploads`: Boolean controlling upload functionality
  - `allowPhotoViewing`: Boolean controlling gallery/album access
  - `guestAccessCode`: Alphanumeric code for portal access
  - `portalMessage`: Custom welcome message for guests
- **Tasks Subcollection**: Wedding planning tasks and checklists
- **Budget Subcollection**: Budget items and expense tracking
- **Guests Subcollection**: Guest lists and RSVP management
- **Photos Collection**: Guest uploaded photos organized by wedding and category

### QR Code Integration
- **Dynamic Generation**: Wedding-specific portal URLs with unique QR codes
- **Download Functionality**: High-resolution QR codes with couple names in filename
- **Share Integration**: Native mobile sharing with fallback to clipboard
- **Modal Display**: Professional QR code viewer with multiple action options

### Mobile-First Design Principles
- **Touch Optimization**: Large touch targets, swipe gestures, smooth animations
- **Camera Priority**: Direct camera access as primary upload method
- **Full-Screen Experience**: Immersive photo viewing with bottom metadata cards
- **Progressive Enhancement**: Enhanced desktop experience while prioritizing mobile
- **Performance**: Optimized image loading, lazy loading, and smooth transitions

### Portal Permission System
- **Real-Time Enforcement**: Settings checked on page load and navigation
- **Graceful Degradation**: Professional locked states with helpful messaging
- **Dynamic Navigation**: Menu items show/hide based on permissions
- **User Guidance**: Clear alternative suggestions when features are disabled

### Testing Guidelines
- Test authentication flows across all access methods
- Verify Firebase integration and real-time updates
- Check responsive design on multiple screen sizes
- Validate form submissions and error handling
- Test QR code generation and scanning functionality
- Verify portal permission enforcement across all pages
- Test mobile camera integration and photo upload flows
- **Projection Tool Testing**: Validate historical data integration and regional pricing
- **Financial Model Accuracy**: Test seasonality patterns and volatility scenarios

### Deployment Process
1. **Build Project**: `npm run build`
2. **Deploy to Firebase**: `firebase deploy`
3. **Verify Deployment**: Test at Firebase hosting URL
4. **QR Code Testing**: Verify QR codes work with deployed URLs
5. **Mobile Testing**: Test on actual mobile devices for camera functionality

### Performance Considerations
- **Image Optimization**: Automatic compression for uploaded photos
- **Lazy Loading**: Photos load as needed in gallery views
- **Efficient Queries**: Optimized Firestore queries for permissions
- **Caching**: Component-level caching for wedding settings
- **Mobile Optimization**: Touch-friendly interactions with smooth animations

## Support & Development
For technical development and feature implementation, reference this document and the SETUP.md guide. The platform now includes comprehensive portal controls, mobile-first design, professional user experience across all wedding planning and guest portal features, plus an advanced business projection tool with historical market data integration for accurate financial modeling.