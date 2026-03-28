# Repository Guidelines

## Project Structure & Module Organization
`src/` contains the application code. Use `src/pages/` for route-level screens such as `Planning/`, `Portal/`, `Admin/`, and `Planners/`; place shared UI in `src/components/`; keep app state in `src/contexts/`; and put Firebase access code in `src/firebase/`. Reusable helpers belong in `src/hooks/`, `src/utils/`, and `src/data/`. Static assets live in `public/` and `src/assets/`. Do not hand-edit generated output in `build/`.

## Build, Test, and Development Commands
- `npm install`: install project dependencies.
- `npm start`: run the Create React App dev server locally.
- `npm test -- --watchAll=false`: run the Jest test suite once.
- `npm run build`: create a production build and surface CRA lint/build errors.
- `firebase deploy`: deploy Hosting and configured Firebase resources after verifying rules and config.

## Coding Style & Naming Conventions
This project uses JavaScript React with Chakra UI and the `react-app` ESLint preset. Follow the existing file-local style, but default to semicolons, two-space indentation in JSX blocks, and clear import grouping. Use PascalCase for React components and page files (`PlannerPublicProfile.js`), camelCase for hooks and utilities (`useGuestRolePermissions.js`, `photoUtils.js`), and keep route folders and feature folders grouped by domain. Prefer small, focused components over large mixed-responsibility files.

## Testing Guidelines
Jest and React Testing Library are already configured through CRA (`src/setupTests.js`). Name tests `*.test.js` and colocate them with the feature they cover when practical. Favor user-facing assertions over implementation details. Before opening a PR, run `npm test -- --watchAll=false`; for risky UI changes, also run `npm start` and manually verify the affected flow.

## Commit & Pull Request Guidelines
Recent history mixes plain subjects and Conventional Commit prefixes, so prefer concise imperative messages such as `feat: add planner profile filters` or `Refactor guest portal gallery`. Keep each commit scoped to one logical change. Pull requests should include a short summary, testing performed, linked issue or task when applicable, and screenshots or screen recordings for UI changes.

## Security & Configuration Tips
Keep Firebase keys and environment values in `.env`; never commit secrets. If you change access logic or uploads, review `firestore.rules`, `storage.rules`, and related Firebase helpers together so data access stays consistent.
