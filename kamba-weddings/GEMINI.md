# Project Overview

This is a web application for "Kamba Weddings," a digital-first wedding planning service in Zambia. The application is built with React and utilizes Firebase for backend services, including authentication, Firestore database, and storage. The UI is built with Chakra UI, a component-based library for React.

The application provides a comprehensive suite of tools for wedding planning, including:

*   **Bridal Styling:** Services for gowns, makeup, nails, and hair.
*   **Digital Planning Tools:** Checklist, budget tracking, and guest management.
*   **QR Guest Experience:** Guests can scan QR codes for event information.
*   **Wedding Memory Albums:** Curated post-wedding albums and thank-you notes.

The application has a client-facing side for wedding planning and a guest-facing side for accessing wedding information.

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
*   **State Management:** The project uses React Context for state management. `AuthContext` manages user authentication, and `WeddingContext` manages wedding-related data.
*   **Routing:** The project uses React Router for navigation.
*   **Styling:** The project uses a custom theme located in `src/theme/index.js`.
*   **Firebase:** The project uses Firebase for backend services. The Firebase configuration is located in `src/firebase/config.js`.
