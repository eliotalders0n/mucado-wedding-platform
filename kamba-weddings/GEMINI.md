# Project Overview

This is a web application for "Kamba Weddings," a digital-first wedding planning service in Zambia. The application is built with React and utilizes Firebase for backend services, including authentication, Firestore database, and storage. The UI is built with Chakra UI, a component-based library for React.

The application provides a comprehensive suite of tools for wedding planning, including:

*   **Bridal Styling:** Services for gowns, makeup, nails, and hair.
*   **Digital Planning Tools:** Checklist, budget tracking, and guest management.
*   **QR Guest Experience:** Guests can scan QR codes for event information.
*   **Wedding Memory Albums:** Curated post-wedding albums and thank-you notes.

The application has a client-facing side for wedding planning and a guest-facing side for accessing wedding information.

## Key Features

### For Wedding Planners/Couples:

*   **Dashboard:** An overview of the wedding planning progress, including task status, budget summary, and guest RSVPs.
*   **Checklist:** A comprehensive, categorized task list with due dates and completion status.
*   **Budget:** A detailed budget tracker with categories, budgeted vs. actual amounts, and payment status.
*   **Guest List:** Management of guest information, RSVPs, and invitations.
*   **Invitation Preview:** A tool to design and preview wedding invitations.
*   **Photo Manager:** A gallery to manage and categorize wedding photos.
*   **Timeline Manager:** A tool to create and manage the wedding day timeline.
*   **Portal Settings:** Configuration of the guest-facing portal, including access control and feature toggles.

### For Guests:

*   **Wedding Portal:** A central hub for guests to access wedding information.
*   **Gallery:** A photo gallery where guests can view and upload photos.
*   **Timeline:** A real-time view of the wedding day schedule.
*   **RSVP:** Guests can RSVP to the wedding directly through the portal.

### For Admins:

*   **Admin Dashboard:** A comprehensive overview of the entire system, including key metrics and recent activity.
*   **User Management:** Management of all user accounts, including roles and statuses.
*   **Role Management:** Configuration of user roles and their associated permissions.
*   **Wedding Management:** A global view and management of all weddings on the platform.
*   **Vendor Management:** Management of service providers and vendor applications.
*   **Finance Management:** Tracking of revenue and vendor payouts.
*   **Content Review:** Moderation of user-uploaded content, such as photos.
*   **QR & Guest Management:** Analytics and management of the QR code guest experience.
*   **Analytics:** In-depth business analytics and performance metrics.
*   **System Settings:** Global configuration of the platform.

# Building and Running

The following scripts are available for building and running the application:

*   `npm start`: Runs the app in development mode.
*   `npm test`: Launches the test runner.
*   `npm run build`: Builds the app for production.

To run the application, you will need to create a `.env` file in the root of the project and add the following Firebase configuration:

```
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
```

# Development Conventions

*   **UI:** The project uses Chakra UI for building the user interface.
*   **State Management:** The project uses React Context for state management. `AuthContext` manages user authentication, `WeddingContext` manages wedding-related data, `GuestAuthContext` manages guest authentication, and `RBACContext` manages role-based access control.
*   **Routing:** The project uses React Router for navigation.
*   **Styling:** The project uses a custom theme located in `src/theme/index.js`.
*   **Firebase:** The project uses Firebase for backend services. The Firebase configuration is located in `src/firebase/config.js`.
*   **Protected Routes:** The application uses a combination of `ProtectedRoute`, `AdminProtectedRoute`, and `PermissionProtectedRoute` components to manage access to different parts of the application based on user authentication and roles.
*   **Error Handling:** The application has dedicated error pages for `401 Unauthorized`, `403 Forbidden`, and `404 Not Found` errors. It also has a maintenance mode page.
*   **Data Fetching:** Data fetching from Firestore is primarily handled in the `src/firebase/firestore.js` and `src/firebase/adminFirestore.js` files.
*   **Custom Hooks:** The application uses custom hooks for features like `useGuestRolePermissions` and `useMaintenanceMode`.
*   **Utilities:** Utility functions are located in the `src/utils` directory, including `createSuperAdmin.js` for initial setup, `photoUtils.js` for photo-related functions, and `weddingUtils.js` for wedding-related functions.