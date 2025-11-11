# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Kamba Weddings is a comprehensive React-based wedding planning platform combining Kamba's bridal styling expertise with Appfusion Studio's digital infrastructure. Features mobile-first design, QR code sharing, and granular portal access controls.

**IMPORTANT:** The actual codebase is located in the `/kamba-weddings` subdirectory. All development commands should be run from that directory.

## Key Technologies
- **Frontend**: React (no TypeScript), Chakra UI, React Router DOM
- **Backend**: Firebase (Auth, Storage, Hosting, Firestore)
- **Styling**: Custom Chakra UI theme (white, black, gold color scheme)
- **QR Code**: react-qr-code, qrcode libraries for sharing functionality
- **Mobile-First**: Instagram-style interface with touch-optimized interactions
- **Business Analytics**: Chart.js for projection visualization, historical data modeling
- **Financial Modeling**: Advanced projection tool with real market data integration

## Development Commands

**Working Directory:** All commands must be run from the `/kamba-weddings` subdirectory.

```bash
cd kamba-weddings  # Always navigate here first
npm start          # Start development server (localhost:3000)
npm run build      # Build for production
npm test           # Run tests
```

### Environment Setup
Create a `.env.local` file in `/kamba-weddings` with Firebase credentials (see `.env` for required variables):
```bash
REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=...
REACT_APP_FIREBASE_PROJECT_ID=...
REACT_APP_FIREBASE_STORAGE_BUCKET=...
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
REACT_APP_FIREBASE_APP_ID=...
```

## Firebase Commands

```bash
firebase deploy              # Deploy hosting, Firestore rules, and storage rules
firebase deploy --only hosting   # Deploy hosting only
firebase deploy --only firestore # Deploy Firestore rules only
firebase deploy --only storage   # Deploy storage rules only
firebase login               # Authenticate Firebase CLI
```

**Note:** Firebase config is in `firebase.json`. Build output goes to `/build` directory.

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
kamba-weddings/
├── src/
│   ├── components/
│   │   ├── Layout/            # Header, Footer
│   │   ├── Portal/Gallery/    # PhotoCard, VideoPlayer, AlbumGrid, CategoryTabs
│   │   ├── ProtectedRoute.js  # Standard authentication wrapper
│   │   ├── AdminProtectedRoute.js  # RBAC-enabled admin route protection
│   │   └── WeddingSelector.js # Multi-wedding dropdown
│   ├── contexts/
│   │   ├── AuthContext.js     # User authentication & registration
│   │   ├── RBACContext.js     # Role-Based Access Control system
│   │   ├── WeddingContext.js  # Wedding CRUD operations
│   │   └── GuestAuthContext.js # Guest portal authentication
│   ├── firebase/
│   │   ├── config.js          # Firebase initialization
│   │   └── firestore.js       # Database helpers
│   ├── pages/
│   │   ├── Admin/             # Admin console (see Admin Panel Architecture below)
│   │   ├── Auth/              # Login, Register
│   │   ├── Planning/          # Dashboard, Budget, GuestList, Checklist, PortalSettings
│   │   ├── Portal/            # Guest portal pages (Gallery, Uploads, Timeline, Album)
│   │   ├── Error/             # Error pages
│   │   ├── Home.js            # Landing page
│   │   ├── Projection.js      # Business analytics tool
│   │   └── PublicInvitation.js # Public invitation viewer
│   ├── utils/
│   │   ├── createSuperAdmin.js # Utility to create first super admin
│   │   ├── photoUtils.js      # Photo processing helpers
│   │   └── weddingUtils.js    # Wedding data helpers
│   └── theme/
│       └── index.js           # Chakra UI theme (black, white, gold)
├── public/                    # Static assets
├── firebase.json              # Firebase configuration
├── firestore.rules            # Database security rules
├── storage.rules              # Storage security rules
└── package.json               # Dependencies
```

## Admin Panel Architecture

The admin console (`src/pages/Admin/`) provides comprehensive platform management:

```
Admin/
├── AdminDashboard.js          # Overview stats and metrics
├── AdminLayout.js             # Layout with RBAC-aware navigation
├── AdminSidebar.js            # Permission-filtered menu
├── UserManagement.js          # Manage couples and users
├── WeddingManagement.js       # Oversee all wedding projects
├── RoleManagement.js          # RBAC role configuration (super admin only)
├── QRGuestManagement.js       # QR code analytics and guest interactions
├── ContentReview.js           # Photo/content moderation
├── Analytics.js               # Platform analytics and reports
├── VendorManagement/          # Vendor management module
├── FinanceManagement/         # Payment and payout tracking
└── SystemSettings/            # Platform configuration
```

**Key Feature:** Admin routes use `AdminProtectedRoute` with RBAC permission checks.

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

### ✅ Completed - Admin Console & RBAC
- **Comprehensive Admin Panel** with dashboard, analytics, and management tools
- **Role-Based Access Control (RBAC)** with 5 system roles and granular permissions
- **User Management** - View, edit, suspend users with role assignment
- **Wedding Management** - Oversee all weddings, tasks, guests, and budgets
- **Content Review** - Photo moderation and approval workflows
- **QR Guest Management** - Analytics and guest interaction tracking
- **Role Management Page** - Visual permission matrix (super admin only)
- **Dynamic Navigation** - Permission-filtered menus in admin interface

### ✅ Completed - RBAC Implementation
- Application-level permission system replacing complex Firebase rules
- Real-time permission updates with Firestore listeners
- Automatic user document creation with 'couple' role on signup
- AdminProtectedRoute component with permission/role checks
- Helper functions: hasPermission, hasRole, isAdmin, isSuperAdmin
- Comprehensive permission categories across all platform features

## Critical Architectural Decisions

### No TypeScript
This project uses **plain JavaScript** (not TypeScript). Maintain consistency by avoiding TypeScript syntax in all files.

### RBAC Over Firebase Rules
The platform uses **application-level RBAC** instead of complex Firebase security rules. This provides:
- Centralized permission management in `RBACContext.js`
- Flexible role definitions without rule redeployment
- Easier testing and debugging
- Simplified Firebase rules focusing on authentication only

**Important:** When adding new features requiring permissions:
1. Define permissions in RBACContext
2. Use helper functions (hasPermission, hasRole) in components
3. Keep Firebase rules simple (authenticated vs unauthenticated)

### Real-Time Context Updates
Key contexts (AuthContext, RBACContext, WeddingContext) use **Firestore listeners** rather than one-time fetches:
- Permission changes take effect immediately
- Wedding settings update without page refresh
- Users see real-time data across devices

### Portal URL Structure
Guest portals use wedding-specific URLs: `/portal/{weddingId}`
- Enables direct QR code linking
- Separates guest experience from planning interface
- Allows per-wedding access controls

### Mobile-First Design Philosophy
All UI components prioritize mobile experience:
- Touch targets minimum 44x44px
- Camera access as primary photo upload method
- Full-screen interactions for immersive experience
- Progressive enhancement for desktop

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

## Role-Based Access Control (RBAC) System

**Context:** `RBACContext.js` provides comprehensive permission management.

### System Roles
1. **Super Admin** - Full system access (all permissions)
2. **Admin** - User/wedding/content management (limited permissions)
3. **Couple** - Own wedding management (default role on signup)
4. **Vendor** - Assigned wedding and booking management
5. **Guest** - Portal access only

### Permission Categories
- **User Management:** `users.read`, `users.write`, `users.delete`
- **Wedding Management:** `weddings.read`, `weddings.write`, `weddings.delete`
- **Photo Management:** `photos.read`, `photos.write`, `photos.delete`
- **Guest Management:** `guests.read`, `guests.write`, `guests.delete`
- **Budget/Task Management:** `budget.*`, `tasks.*`
- **System:** `settings.*`, `roles.manage`, `reports.*`

### RBAC Helper Functions
```javascript
const {
  hasPermission,        // Check single permission
  hasAnyPermission,     // Check if user has any of [permissions]
  hasAllPermissions,    // Check if user has all of [permissions]
  hasRole,              // Check specific role
  isAdmin,              // Quick admin check
  isSuperAdmin          // Quick super admin check
} = useRBAC();
```

### Creating the First Super Admin
Run utility from `/src/utils/createSuperAdmin.js` to create initial super admin account.

**Reference:** See `RBAC_SETUP_GUIDE.md` for complete RBAC implementation details.

### Key Context Providers
- **AuthContext**: User authentication, auto-creates user documents with 'couple' role on signup
- **RBACContext**: Permission checking and role management
- **WeddingContext**: Multi-wedding support, CRUD operations
- **GuestAuthContext**: Guest portal authentication with alphanumeric codes

### Core Components
- **ProtectedRoute**: Standard authentication wrapper for planning features
- **AdminProtectedRoute**: RBAC-enabled route protection with permission checks
- **WeddingSelector**: Multi-wedding dropdown for planners
- **Layout Components**: Header, Footer, AdminLayout, PlanningLayout, PortalLayout
- **Permission Components**: Dynamic navigation with permission-based filtering

## Database Schema

### Firestore Collections

**users/** - User profiles with role-based permissions
```javascript
{
  email: string,
  role: 'couple' | 'admin' | 'superadmin' | 'vendor' | 'guest',
  displayName: string,
  firstName: string,
  lastName: string,
  phone: string,
  createdAt: timestamp,
  updatedAt: timestamp,
  lastLoginAt: timestamp,
  status: 'active' | 'suspended'
}
```

**weddings/** - Wedding project data
```javascript
{
  ownerId: string,                  // User ID of couple
  coupleName: string,
  weddingDate: timestamp,
  venue: string,
  portalEnabled: boolean,           // Master portal toggle
  guestCodeRequired: boolean,       // Require access code for portal
  guestAccessCode: string,          // Alphanumeric portal access code
  allowPhotoUploads: boolean,       // Enable guest photo uploads
  allowPhotoViewing: boolean,       // Enable guest gallery access
  portalMessage: string,            // Custom guest welcome message
  budget: number,
  guestCount: number,
  status: 'planning' | 'active' | 'completed',
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**weddings/{id}/tasks/** - Wedding planning tasks (subcollection)
**weddings/{id}/budget/** - Budget items and tracking (subcollection)
**weddings/{id}/guests/** - Guest list with RSVP status (subcollection)
**weddings/{id}/invitations/** - Digital invitations (subcollection)
**weddings/{id}/timeline/** - Wedding day timeline events (subcollection)

**photos/** - Guest-uploaded media
```javascript
{
  weddingId: string,
  uploadedBy: string,
  category: 'ceremony' | 'reception' | 'candid' | 'other',
  url: string,
  thumbnailUrl: string,
  caption: string,
  uploadedAt: timestamp,
  approved: boolean,
  isVideo: boolean
}
```

**vendors/** - Wedding service providers (vendor management module)
**payments/** - Transaction records (finance module)
**roles/** - Custom role definitions for RBAC system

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

## Testing & Development Guidelines

### Testing Priority Areas
1. **Authentication Flows**
   - User signup/login with automatic role assignment
   - Guest portal access with alphanumeric codes
   - RBAC permission enforcement across routes
   - Admin authentication and role verification

2. **Permission System**
   - Test all RBAC helper functions (hasPermission, hasRole, etc.)
   - Verify AdminProtectedRoute blocks unauthorized access
   - Check dynamic navigation filtering based on permissions
   - Test role-specific feature visibility

3. **Firebase Integration**
   - Real-time listeners for wedding data and settings
   - Photo upload/download functionality
   - Firestore rules enforcement
   - Storage rules validation

4. **Mobile-First Features**
   - Camera integration on mobile devices
   - Touch interactions and swipe gestures
   - Full-screen gallery viewing
   - QR code generation and scanning

5. **Portal Access Controls**
   - portalEnabled master toggle enforcement
   - Photo upload/viewing permission checks
   - Guest access code validation
   - Real-time settings updates without page refresh

### Running Tests
```bash
cd kamba-weddings
npm test                    # Run all tests
npm test -- --coverage      # With coverage report
npm test -- --watch         # Watch mode for development
```

### Deployment Process
```bash
cd kamba-weddings
npm run build              # Build production bundle
firebase deploy            # Deploy everything (hosting + rules)
```

**Post-Deployment Checklist:**
1. Test authentication flows on production URL
2. Verify QR codes work with deployed portal URLs
3. Test mobile camera integration on real devices
4. Validate Firestore and Storage rules enforcement
5. Check admin panel RBAC permissions
6. Verify portal access controls work correctly

### Performance Considerations
- **Image Optimization**: Automatic compression for uploaded photos
- **Lazy Loading**: Photos load as needed in gallery views
- **Efficient Queries**: Optimized Firestore queries for permissions
- **Caching**: Component-level caching for wedding settings
- **Mobile Optimization**: Touch-friendly interactions with smooth animations

## Additional Documentation

This codebase includes comprehensive guides for specific features:

- **RBAC_SETUP_GUIDE.md** - Complete RBAC implementation with Firebase rules setup
- **RBAC_AUDIT_REPORT.md** - Security audit findings and permission alignment
- **RBAC_ROUTE_PROTECTION_GUIDE.md** - Route protection implementation patterns
- **ADMIN_SPEC.md** - Admin console architecture and data flow specifications
- **GUEST_PORTAL_PERMISSIONS_GUIDE.md** - Guest portal access control documentation
- **VENDOR_PAYOUT_SYSTEM_GUIDE.md** - Vendor payment and commission tracking
- **SIGNUP_SETUP_GUIDE.md** - User registration and onboarding flow
- **SETUP.md** - Initial project setup and configuration
- **CHANGELOG.md** - Historical changes and version history (MUST update before commits)
- **AUTHENTICATION_UPDATE_SUMMARY.md** - Authentication system enhancements

## Common Development Patterns

### Adding a New Admin Feature
1. Create page in `src/pages/Admin/`
2. Wrap route with `<AdminProtectedRoute requiredPermissions={[...]} />`
3. Use `useRBAC()` hook for permission checks within component
4. Add navigation item to `AdminSidebar.js` with permission filter
5. Update `Admin/index.js` with new route

### Adding a New Portal Feature
1. Create page in `src/pages/Portal/`
2. Add settings toggle to `weddings` collection schema (if needed)
3. Implement setting check in `PortalSettings.js` management page
4. Add permission enforcement in portal page component
5. Update `PortalSidebar.js` and `PortalBottomNav.js` navigation

### Modifying RBAC Permissions
1. Update role definitions in `src/contexts/RBACContext.js`
2. Adjust Firestore rules in `firestore.rules` if needed
3. Test permission changes in RoleManagement admin page
4. Document changes in CHANGELOG.md

### Working with Firebase
- **Config:** `src/firebase/config.js` - Firebase initialization
- **Helpers:** `src/firebase/firestore.js` - Database operation helpers
- **Rules:** `firestore.rules` and `storage.rules` - Security rules
- **Deploy Rules Only:** `firebase deploy --only firestore` or `--only storage`