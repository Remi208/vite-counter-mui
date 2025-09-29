# vite-counter-mui

# Project Setup

1. Use Node.js version 22.20.0.
2. Use pnpm version 10.9.0.
3. Run "pnpm install" or "pnpm i" to install dependencies.
4. Use "pnpm run dev" or "pnpm dev" to start the development server.
5. Use "pnpm run lint:fix" to automatically fix linting issues before commits.
6. Use "pnpm run lint" to check code style using ESLint before commits.
7. Use "pnpm run build" to create a production build.
8. Use "pnpm run preview" to serve the production build locally.
9. Use "pnpm run test" to run unit tests.
10. Use "pnpm run coverage" to see unit tests code coverage.

# The project uses strict ESLint rules, configurable in the eslint.config.js file.

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite
- **UI Library:** Material-UI (MUI) v7
- **Testing:** vitest, @testing-library/react

# Implemented features:

## Core functionality:

- A counter number;
- Buttons for increment and decrement;
- Number field for custom increment/decrement step;
- Minimum allowed number - 0, and maximum allowed number as constant inside the code (currently 500);

## Optional features:

- Added action history log, including "updated time ago";
- Implemented support of the light, dark and auto theme mode;
- Counter value, counter step input value, theme mode and action log history is saved in the local storage;
- Added animation for increase/decrease actions;
- Added unit tests for the core Counter component;
