# Interactive Recipe Book — Project Documentation

> **Authors:** Harnish Prajapati, Krish Patel  
> **Stack:** React 19 · Vite · Bootstrap · React Router DOM · LocalStorage  
> **Structure:** Three iterative assignments, each building on the previous

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Repository Structure](#2-repository-structure)
3. [Assignment 1 — Core CRUD & Form](#3-assignment-1--core-crud--form)
4. [Assignment 2 — Search, Sort & Pagination](#4-assignment-2--search-sort--pagination)
5. [Assignment 3 — Routing & Detail Views](#5-assignment-3--routing--detail-views)
6. [Component Reference](#6-component-reference)
7. [Utility Reference](#7-utility-reference)
8. [Data Model](#8-data-model)
9. [State Management](#9-state-management)
10. [Getting Started](#10-getting-started)
11. [Evolution Summary](#11-evolution-summary)

---

## 1. Project Overview

**Interactive Recipe Book** is a React single-page application (SPA) that allows users to browse, search, sort, and add recipes. It was developed across three progressive assignments, each introducing new React concepts and features.

| Feature | Assignment 1 | Assignment 2 | Assignment 3 |
|---|---|---|---|
| Display recipe cards | ✅ | ✅ | ✅ |
| Add recipe via form | ✅ | ✅ | ✅ |
| Form draft persistence | ✅ | ✅ | ✅ |
| Favourite toggle | ✅ | ✅ | ✅ |
| Search by name | — | ✅ | ✅ |
| Sort A→Z / Z→A | — | ✅ | ✅ |
| Pagination | — | ✅ | ✅ |
| Auto-refresh (polling) | — | ✅ (3s) | ✅ (5s) |
| Client-side routing | — | — | ✅ |
| Recipe detail page | — | — | ✅ |
| Navigation bar | — | — | ✅ |
| 404 Not Found page | — | — | ✅ |

---

## 2. Repository Structure

```
interactive-recipe-book-main/
├── Aassignment 1/
│   └── interactive-recipe-book/
│       ├── src/
│       │   ├── App.jsx
│       │   ├── components/
│       │   │   ├── RecipeCard.jsx
│       │   │   ├── RecipeForm.jsx
│       │   │   └── RecipeList.jsx
│       │   ├── data/
│       │   │   └── recipes.json
│       │   ├── utils/
│       │   │   └── storage.js
│       │   ├── main.jsx
│       │   ├── App.css
│       │   └── index.css
│       ├── index.html
│       ├── package.json
│       └── vite.config.js
│
├── Aassignment 2/
│   └── interactive-recipe-book/
│       └── src/
│           ├── components/
│           │   ├── Pagination.jsx       ← NEW
│           │   ├── RecipeCard.jsx
│           │   ├── RecipeForm.jsx
│           │   ├── RecipeList.jsx       ← UPDATED
│           │   ├── SearchBar.jsx        ← NEW
│           │   └── SortDropdown.jsx     ← NEW
│           └── utils/
│               ├── recipefilter.js      ← NEW
│               └── storage.js
│
└── Assignment 3/
    └── interactive-recipe-book/
        └── src/
            ├── App.jsx                  ← UPDATED (router)
            ├── components/
            │   ├── NavigationBar.jsx    ← NEW
            │   ├── Pagination.jsx
            │   ├── RecipeCard.jsx       ← UPDATED
            │   ├── RecipeForm.jsx       ← UPDATED
            │   ├── RecipeList.jsx
            │   ├── SearchBar.jsx
            │   └── SortDropdown.jsx
            ├── views/                   ← NEW directory
            │   ├── AboutView.jsx
            │   ├── HomeView.jsx
            │   ├── NotFoundView.jsx
            │   ├── RecipeDetailView.jsx
            │   └── RecipesView.jsx
            └── utils/
                ├── recipeData.js        ← NEW
                ├── recipefilter.js
                └── storage.js
```

---

## 3. Assignment 1 — Core CRUD & Form

### Goal
Establish the foundational React app: display static recipes from a JSON file and allow users to add new recipes via a validated form.

### Key Concepts Introduced
- Functional components with `useState` and `useEffect`
- Controlled form inputs
- Email validation via the `validator` library
- `localStorage` for draft persistence and recipe storage
- `fetch` POST to a mock API (`jsonplaceholder.typicode.com`)
- Optional image upload with `URL.createObjectURL`

### Component Flow

```
App
 ├── RecipeList   → fetches /src/data/recipes.json → renders RecipeCard[]
 └── RecipeForm   → validated form → POST → saves to localStorage
```

### `App.jsx`
The root component. Composes `RecipeList` and `RecipeForm` side by side under a single `<div>`.

```jsx
const App = () => (
  <div>
    <h1>Recipe App</h1>
    <RecipeList />
    <RecipeForm />
  </div>
);
```

### `RecipeForm.jsx`
A controlled form with five fields. Highlights:

- **Draft auto-save:** Every state change fires a `useEffect` that calls `saveFormDraft()`, persisting the partial form to `localStorage["formDraft"]`.
- **Draft restore:** On mount, `loadFormDraft()` re-populates all fields if a draft exists.
- **Validation:** `validator.isEmail(email)` gates submission; an `alert` is shown on failure.
- **Submission:** A `fetch` POST is sent to JSONPlaceholder (mock API). On success, the recipe is appended to `localStorage["recipes"]`, the draft is cleared, and fields reset.
- **Loading state:** The submit button reads `"Loading.."` while `status === "loading"`.

| Field | Input Type | Notes |
|---|---|---|
| Email | `<input type="email">` | Validated with `validator.isEmail` |
| Recipe Title | `<input type="text">` | Required |
| Ingredients | `<input type="text">` | Comma-separated, split on submit |
| Instructions | `<textarea>` | Required, 5 rows |
| Image | `<input type="file">` | Optional; preview shown via object URL |

### `RecipeCard.jsx`
Displays a single recipe. Uses `useState` to track local `isFavorite` state (seeded from `recipe.isFavorite`). A star button (`★` / `☆`) toggles the favourite status visually — state is local only in this version.

### `RecipeList.jsx`
Fetches `recipes.json` on mount via `useEffect` and maps each entry to a `<RecipeCard>`.

---

## 4. Assignment 2 — Search, Sort & Pagination

### Goal
Extend the recipe list with live search, alphabetical sorting, client-side pagination, and an auto-refresh polling mechanism.

### Key Concepts Introduced
- `useRef` for tracking component mount state (avoiding stale async updates)
- `setInterval` for polling / auto-refresh
- Client-side filtering and sorting without external state management
- Composable presentational components (`SearchBar`, `SortDropdown`, `Pagination`)

### New & Updated Components

#### `RecipeList.jsx` (major update)
Now owns all display logic:

```
recipes (raw) 
  → filter by searchQuery (.name.toLowerCase().includes)
  → sort by sortOrder (asc / desc via .localeCompare)
  → paginate (4 per page)
  → render currentRecipes as <RecipeCard> grid
```

**Auto-refresh:** A `setInterval` fires `loadRecipes()` every 3 seconds. Each fetch shuffles the data randomly so the refresh is visually apparent. A `useRef(true)` guard (`isMounted`) prevents state updates after unmount.

**Pagination guard:** A `useEffect` watches `totalPages` and clamps `currentPage` so it never exceeds the last available page (e.g., after the search narrows results).

#### `SearchBar.jsx`
Stateless controlled component. Receives `searchQuery` and `setSearchQuery` as props and renders a plain text `<input>`.

#### `SortDropdown.jsx`
Stateless `<select>` with three options: unsorted (default), A→Z (`asc`), Z→A (`desc`). Resets `currentPage` to 1 on sort change to avoid empty pages.

#### `Pagination.jsx`
Renders Previous / numbered page buttons / Next. Disables Previous on page 1 and Next on the last page. Calls `onPageChange(page)` prop on every button click.

```
Props:
  currentPage  : number   – active page (1-indexed)
  totalPages   : number   – total page count
  onPageChange : function – (pageNumber) => void
```

#### `recipefilter.js` (utility)
Exports three pure functions for use outside `RecipeList` if needed:

```js
filterRecipes(recipes)           // pass-through (placeholder for future filters)
sortRecipes(recipes, order)      // sorts by recipe.title asc/desc
searchRecipes(recipes, query)    // matches title or any ingredient
```

> Note: `recipefilter.js` uses `recipe.title` while `RecipeList.jsx` uses `recipe.name`. The JSON data uses `name`; the utility was written ahead of the A3 data normalization.

---

## 5. Assignment 3 — Routing & Detail Views

### Goal
Introduce React Router DOM for multi-page navigation. Add a detail view per recipe, a navigation bar, an about page, and a 404 fallback.

### Key Concepts Introduced
- `react-router-dom` v6: `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`
- `useParams` to extract dynamic route segments (`:id`)
- `useNavigate` and `useLocation` for programmatic navigation
- Separation of concerns: **views** (pages) vs **components** (reusable UI)
- `bootstrap` CSS framework integrated via npm import

### Route Map

| Path | View Component | Description |
|---|---|---|
| `/` | `HomeView` | Landing page / welcome screen |
| `/recipes` | `RecipesView` | Recipe list with search, sort, pagination |
| `/recipes/:id` | `RecipeDetailView` | Full detail for a single recipe |
| `/about` | `AboutView` | About the application |
| `*` | `NotFoundView` | 404 catch-all |

### `App.jsx` (updated)
Wraps everything in `<Routes>` and maps each path to its view. A persistent `<NavigationBar>` renders above the `<main>` container on every route.

```jsx
<>
  <NavigationBar />
  <main className="container mt-4">
    <Routes>
      <Route path="/" element={<HomeView />} />
      <Route path="/recipes" element={<RecipesView />} />
      <Route path="/recipes/:id" element={<RecipeDetailView />} />
      <Route path="/about" element={<AboutView />} />
      <Route path="*" element={<NotFoundView />} />
    </Routes>
  </main>
</>
```

### `main.jsx` (updated)
Wraps the application in `<BrowserRouter>` and imports Bootstrap's CSS before the custom `index.css`.

```jsx
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

### `NavigationBar.jsx`
Uses `<NavLink>` for all links so the active route receives the `active fw-bold` CSS classes automatically. Renders a dark Bootstrap navbar with links to Home, Recipes, and About.

### `RecipeDetailView.jsx`
The most complex view. Behaviour:

1. Extracts `id` from URL via `useParams`.
2. Calls `getRecipeById(id)` which merges JSON + localStorage recipes.
3. Loads `localStorage["favorites"]` on mount.
4. Renders a full-page card: image, title, date added, ingredients list, instructions.
5. A favourite star button in the top-right corner persists the toggle to `localStorage["favorites"]`.
6. A "Back to Recipes" button uses `useNavigate` + `useLocation` to return to `/recipes` while preserving any existing query string (e.g., current search/page state).
7. If `id` is not found, renders a friendly "Recipe Not Found" error with a back button.

### `recipeData.js` (utility)
Normalises and merges recipes from two sources:

```js
getAllRecipes()   // merges recipes.json + localStorage["recipes"]
                 // normalises: title = title || name
                 //             dateAdded = dateAdded || "2026-03-01"

getRecipeById(id) // calls getAllRecipes().find() by string-coerced id
```

This ensures user-submitted recipes (added via the form in Assignment 1/2) appear alongside the static JSON data in the detail view.

---

## 6. Component Reference

### `RecipeCard`

**Props:**

| Prop | Type | Description |
|---|---|---|
| `recipe` | `object` | A single recipe object from the data source |

**Behaviour:** Renders an image, recipe name, ingredients list, and instructions. Displays a favourite star toggle button. In A1/A2 the favourite state is local (lost on refresh); in A3 it is persisted via `localStorage` in `RecipeDetailView`.

---

### `RecipeForm`

**Props:** None (self-contained).

**State:**

| State Variable | Purpose |
|---|---|
| `email` | Email field value |
| `title` | Recipe title field value |
| `ingredients` | Raw comma-separated ingredient string |
| `instructions` | Instructions textarea value |
| `image` | Object URL of selected file (or `null`) |
| `message` | Success / error feedback string |
| `status` | `""` / `"loading"` / `"success"` / `"error"` |

---

### `RecipeList`

**Props:** None (self-contained).

**Internal state:** `recipes`, `searchQuery`, `sortOrder`, `currentPage`, `lastUpdated`.

**Renders:** Search input, `SortDropdown`, grid of `RecipeCard`s, `Pagination`.

---

### `Pagination`

| Prop | Type | Description |
|---|---|---|
| `currentPage` | `number` | Currently active page (1-indexed) |
| `totalPages` | `number` | Total number of pages |
| `onPageChange` | `function` | Callback: `(pageNumber) => void` |

---

### `SortDropdown`

| Prop | Type | Description |
|---|---|---|
| `sortOrder` | `string` | `""`, `"asc"`, or `"desc"` |
| `setSortOrder` | `function` | State setter for sort order |
| `setCurrentPage` | `function` | Resets pagination to page 1 on sort change |

---

### `SearchBar`

| Prop | Type | Description |
|---|---|---|
| `searchQuery` | `string` | Controlled input value |
| `setSearchQuery` | `function` | State setter |

---

### `NavigationBar` (A3)

**Props:** None. Uses `NavLink` for active-state styling automatically.

---

## 7. Utility Reference

### `storage.js`

```js
saveFormDraft(data)   // saves object to localStorage["formDraft"] as JSON
loadFormDraft()       // parses and returns localStorage["formDraft"], or {}
clearFormDraft()      // removes localStorage["formDraft"]

saveFavorites(favorites)  // saves array to localStorage["favorites"]
loadFavorites()           // returns array from localStorage["favorites"], or []
```

---

### `recipefilter.js`

```js
filterRecipes(recipes)           // identity pass-through (future use)
sortRecipes(recipes, order)      // sorts by recipe.title; order: "asc" | "desc"
searchRecipes(recipes, query)    // filters by title or any ingredient match
```

---

### `recipeData.js` (A3)

```js
getAllRecipes()        // merges + normalises JSON and localStorage recipes
getRecipeById(id)      // finds a single recipe by id (string or number)
```

---

## 8. Data Model

### Static Recipe (`recipes.json`)

```json
{
  "id": 1,
  "name": "Spaghetti Bolognese",
  "title": "Spaghetti Bolognese",
  "ingredients": ["pasta", "ground beef", "tomato sauce"],
  "instructions": "Cook pasta. Brown beef. Mix with sauce.",
  "image": "https://example.com/image.jpg",
  "dateAdded": "2026-01-15"
}
```

> Both `name` and `title` may be present. `recipeData.js` normalises these to always have a `title`.

### User-Submitted Recipe (localStorage)

```json
{
  "id": 1712345678000,
  "email": "user@example.com",
  "title": "My Custom Recipe",
  "ingredients": ["flour", "sugar", "eggs"],
  "instructions": "Mix and bake.",
  "image": "blob:http://localhost:5173/..."
}
```

> `id` is `Date.now()` at submission time. `image` is a temporary blob URL — it will not persist across sessions.

---

## 9. State Management

This project uses **local component state only** (no Redux, Context, or Zustand). Cross-session persistence is handled entirely via `localStorage`.

| Data | Storage | Scope |
|---|---|---|
| Recipe list (JSON) | `fetch` from static file | Read-only, in-memory |
| User recipes | `localStorage["recipes"]` | Persistent across sessions |
| Form draft | `localStorage["formDraft"]` | Persistent, cleared on submit |
| Favourites | `localStorage["favorites"]` | Persistent across sessions |
| Search query | `useState` in `RecipeList` | Component lifetime only |
| Sort order | `useState` in `RecipeList` | Component lifetime only |
| Current page | `useState` in `RecipeList` | Component lifetime only |

---

## 10. Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation & Development

```bash
# Clone or unzip the project, then navigate to an assignment folder:
cd "Assignment 3/interactive-recipe-book"

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Available Scripts

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Starts Vite HMR dev server |
| Production build | `npm run build` | Outputs to `dist/` |
| Preview build | `npm run preview` | Serves the production build locally |
| Lint | `npm run lint` | Runs ESLint across all source files |

### Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.0 | UI library |
| `react-dom` | ^19.2.0 | DOM renderer |
| `react-router-dom` | ^7.x | Client-side routing (A3 only) |
| `bootstrap` | ^5.x | CSS framework (A3 only) |
| `validator` | ^13.15.26 | Email validation in form |
| `vite` | ^7.2.4 | Build tool and dev server |

---

## 11. Evolution Summary

```
Assignment 1                Assignment 2                 Assignment 3
──────────────              ──────────────               ──────────────
Static recipe display  →    + Live search            →   + React Router
Add recipe form             + A→Z / Z→A sort             + Multi-page views
Email validation            + Pagination (4/page)         + Recipe detail page
Draft auto-save             + Auto-refresh (3s poll)      + Auto-refresh (5s poll)
                                                           + NavigationBar
Favourite toggle            + SortDropdown                + 404 fallback
localStorage CRUD           + recipefilter.js             + recipeData.js
                                                           + Bootstrap styling
```

Each assignment is a standalone, runnable project. Assignment 3 represents the most complete version and is the recommended starting point for further development.
