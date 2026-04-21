# Beta X Test

A modern, responsive Next.js application that allows users to search for GitHub repositories.

## How to run the project

This project is built using Next.js. To get started locally, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd beta-x-test
   ```

2. **Set up environment variables**:
   Create a `.env.local` file in the root of the project and add the following variable (used for fetching GitHub repositories):
   ```env
   NEXT_PUBLIC_GITHUB_API_URL=https://api.github.com/search/repositories
   ```

3. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open the app**:
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Architecture & Decisions

### Component Structure
The project adopts a modular, feature-based architecture. Components are cleanly separated into two main directories:
- **`src/components/ui/`**: Contains generic, reusable, "dumb" presentation components (e.g., `Button`, `Input`, `Modal`, `Card`). These components are highly customizable and have no knowledge of the business logic.
- **`src/components/features/`**: Contains domain-specific, "smart" components (e.g., `SearchForm`, `RepoList`, `RepoDetail`). These components handle business logic, interact with the global state, and compose the simpler UI components.

This separation of concerns ensures that our UI elements remain highly reusable across different parts of the application, while keeping business logic centralized and easy to maintain.

### State Management
For global state management, the application uses **React Context API combined with `useReducer`** (`GithubContext.tsx`, `githubReducer.ts`). 
- **Why this approach?** It provides a Redux-like predictable state container (dispatching actions to a reducer) without the boilerplate overhead of installing external libraries like Redux Toolkit. It perfectly handles complex state transitions (loading, success, error states, and storing search results) while completely avoiding prop drilling.

## Future Improvements (With more time)

If given more time, I would add or improve the following:

1. **Pagination or Infinite Scrolling**: Currently, the GitHub API might return a limited set of results per request. Implementing pagination or infinite scrolling would greatly enhance the user experience when browsing through large sets of search results.
2. **Comprehensive Testing**: Add unit tests for the reducer logic and feature components using **Jest** and **React Testing Library**, as well as End-to-End (E2E) tests using **Playwright** or **Cypress** to ensure critical search and modal flows work flawlessly.
3. **API Rate Limiting & Caching**: Implement robust error handling specifically for GitHub's API rate limits. Additionally, adding a caching layer (e.g., using React Query or SWR) would prevent redundant network requests when searching for the exact same term consecutively.
