# Interactive Recipe Book — Project Documentation

> **Authors:** Harnish Prajapati, Krish Patel
> **Stack:** React 19 · Vite · Bootstrap 5 · React Router DOM v7 · LocalStorage
> **Structure:** Four iterative assignments, each building on the previous
> **Live Demo:** [interactive-recipe-book-sigma.vercel.app](https://interactive-recipe-book-sigma.vercel.app/)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Repository Structure](#2-repository-structure)
3. [Assignment 1 — Core CRUD & Form](#3-assignment-1--core-crud--form)
4. [Assignment 2 — Search, Sort & Pagination](#4-assignment-2--search-sort--pagination)
5. [Assignment 3 — Routing & Detail Views](#5-assignment-3--routing--detail-views)
6. [Assignment 4 — Architecture Refactor & Enhanced Filtering](#6-assignment-4--architecture-refactor--enhanced-filtering)
7. [Component Reference](#7-component-reference)
8. [Utility & Hook Reference](#8-utility--hook-reference)
9. [Data Model](#9-data-model)
10. [State Management](#10-state-management)
11. [Getting Started](#11-getting-started)
12. [Evolution Summary](#12-evolution-summary)

---

## 1. Project Overview

**Interactive Recipe Book** is a React single-page application (SPA) that allows users to browse, search, sort, filter, and add recipes. It was developed across four progressive assignments, each introducing new React concepts and architectural patterns.

| Feature | Assignment 1 | Assignment 2 | Assignment 3 | Assignment 4 |
|---|---|---|---|---|
| Display recipe cards | ✅ | ✅ | ✅ | ✅ |
| Add recipe via form | ✅ | ✅ | ✅ | ✅ |
| Form draft persistence | ✅ | ✅ | ✅ | ✅ |
| Favourite toggle | ✅ | ✅ | ✅ | ✅ |
| Search by name | — | ✅ | ✅ | ✅ |
| Sort A→Z / Z→A | — | ✅ | ✅ | ✅ |
| Pagination | — | ✅ | ✅ | ✅ (6/page) |
| Auto-refresh (polling) | — | ✅ (3s) | ✅ (5s) | ✅ (5s) |
| Client-side routing | — | — | ✅ | ✅ |
| Recipe detail page | — | — | ✅ | ✅ |
| Navigation bar | — | — | ✅ | ✅ |
| 404 Not Found page | — | — | ✅ | ✅ |
| Category filter | — | — | — | ✅ |
| Filter by favourites | — | — | — | ✅ |
| Recipe stats dashboard | — | — | — | ✅ |
| URL-synced filter state | — | — | — | ✅ |
| Route loader data | — | — | — | ✅ |
| Contact / Add Recipe page | — | — | — | ✅ |
| Reusable form components | — | — | — | ✅ |
| Custom validation hook | — | — | — | ✅ |
| `useRevalidator` for live updates | — | — | — | ✅ |

---

## 2. Repository Structure

```
interactive-recipe-book/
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
├── Assignment 3/
│   └── interactive-recipe-book/
│       └── src/
│           ├── App.jsx                  ← UPDATED (router)
│           ├── components/
│           │   ├── NavigationBar.jsx    ← NEW
│           │   ├── Pagination.jsx
│           │   ├── RecipeCard.jsx       ← UPDATED
│           │   ├── RecipeForm.jsx       ← UPDATED
│           │   ├── RecipeList.jsx
│           │   ├── SearchBar.jsx
│           │   └── SortDropdown.jsx
│           ├── views/                   ← NEW directory
│           │   ├── AboutView.jsx
│           │   ├── HomeView.jsx
│           │   ├── NotFoundView.jsx
│           │   ├── RecipeDetailView.jsx
│           │   └── RecipesView.jsx
│           └── utils/
│               ├── recipeData.js        ← NEW
│               ├── recipefilter.js
│               └── storage.js
│
└── Assignment 4/
    └── interactive-recipe-book/
        └── src/
            ├── main.jsx                 ← UPDATED (createBrowserRouter + loader)
            ├── components/
            │   ├── CategoryDropdown.jsx ← NEW
            │   ├── Navbar.jsx           ← UPDATED
            │   ├── OrderDropdown.jsx    ← NEW
            │   ├── Pagination.jsx
            │   ├── RecipeCard.jsx
            │   ├── RecipeForm.jsx       ← UPDATED (category field, revalidator)
            │   ├── RecipeList.jsx       ← UPDATED (URL params, category/fav filter)
            │   ├── RecipeStats.jsx      ← NEW
            │   ├── SearchBar.jsx
            │   ├── SortDropdown.jsx     ← UPDATED (favourites mode)
            │   └── form/
            │       ├── FormInput.jsx    ← NEW
            │       └── FormTextarea.jsx ← NEW
            ├── hooks/
            │   └── useRecipeValidation.js ← NEW
            ├── views/
            │   ├── About.jsx
            │   ├── AppLayout.jsx        ← NEW (Outlet-based layout)
            │   ├── Contact.jsx          ← NEW
            │   ├── Home.jsx
            │   ├── NotFound.jsx
            │   ├── RecipeDetail.jsx     ← UPDATED (useRouteLoaderData)
            │   ├── RecipeIndex.jsx      ← NEW
            │   └── RecipeLayout.jsx     ← NEW
            └── utils/
                ├── helpers.js           ← NEW
                ├── recipeData.js
                ├── recipeLoader.js      ← NEW
                ├── recipefilter.js
                ├── storage.js
                └── validation.js        ← NEW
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

> **Note:** `recipefilter.js` uses `recipe.title` while `RecipeList.jsx` uses `recipe.name`. The JSON data uses `name`; the utility was written ahead of the A3/A4 data normalisation.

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

### `NavigationBar.jsx`
Uses `<NavLink>` for all links so the active route receives `active fw-bold` CSS classes automatically. Renders a dark Bootstrap navbar with links to Home, Recipes, and About.

### `RecipeDetailView.jsx`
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

---

## 6. Assignment 4 — Architecture Refactor & Enhanced Filtering

### Goal
Refactor the app around React Router v7's data APIs (route loaders, `useRouteLoaderData`, `useRevalidator`), and introduce category filtering, a favourites sort mode, a recipe stats dashboard, URL-persisted filter state, and a dedicated Add Recipe page.

### Key Concepts Introduced
- `createBrowserRouter` with a top-level route `loader` for data fetching
- `useRouteLoaderData` to consume loader data anywhere in the tree
- `useRevalidator` to trigger a loader re-run after form submission (live recipe list updates without a page reload)
- `useSearchParams` to sync all filter/sort/page state into the URL query string
- `useMemo` for derived state (filtered recipes, stats, category list)
- Custom hook extraction (`useRecipeValidation`)
- Reusable primitive form components (`FormInput`, `FormTextarea`)
- Event-based cross-view favourite sync (`storage` + custom `favorites-updated` events)

### New Route Map

| Path | View Component | Description |
|---|---|---|
| `/` | `Home` | Landing page with "Explore Recipes" CTA |
| `/recipes` | `RecipeIndex` | Stats panel + recipe list with all filters |
| `/recipes/:id` | `RecipeDetail` | Full recipe detail |
| `/contact` | `Contact` | Dedicated Add Recipe page |
| `/about` | `About` | About the application |
| `*` | `NotFound` | 404 catch-all |

### Router Setup (`main.jsx`)
Uses `createBrowserRouter` with a single root route that has `id: "root"` and a `loader: recipeLoader`. All child routes are nested under the `AppLayout` component (which renders a persistent `<Navbar>` above an `<Outlet>`).

```
root (loader: recipeLoader)
 └── AppLayout (Navbar + Outlet)
      ├── /            → Home
      ├── /recipes     → RecipeLayout → Outlet
      │    ├── index   → RecipeIndex
      │    └── :id     → RecipeDetail
      ├── /contact     → Contact
      ├── /about       → About
      └── *            → NotFound
```

### `RecipeIndex.jsx` (new)
The primary recipe listing page. Responsibilities:
- Reads recipes from loader via `useRouteLoaderData("root")`
- Owns the `favorites` state (loaded from `localStorage`, updated via `handleToggleFavorite`)
- Persists favorite changes to `localStorage`
- Passes `recipes`, `favorites`, and `onToggleFavorite` down to `RecipeList` and `RecipeStats`

### `RecipeStats.jsx` (new)
A stats dashboard rendered above the recipe grid. Uses `useMemo` to compute:

| Stat | Description |
|---|---|
| **Total Recipes** | Count of all recipes (JSON + user-submitted) |
| **Unique Categories/Tags** | Count of distinct category and tag values |
| **Most Common Category/Tag** | The label with the highest frequency |
| **Favorited Recipes** | Count of favorited recipes currently in the list |

### `RecipeList.jsx` (major update)
All filter/sort/page state is now stored in the URL via `useSearchParams`. This means filter state survives navigation (e.g., back button from a detail page restores the exact page/search/sort/category).

**URL parameters:**

| Param | Values | Effect |
|---|---|---|
| `search` | string | Filters recipes by title or ingredient |
| `sort` | `""` / `"favorites"` | Default (shuffle) or show favourites only |
| `category` | string | Filters to a specific recipe category |
| `order` | `"asc"` / `"desc"` | Alphabetical sort order |
| `page` | number | Current pagination page |

**Filter pipeline:**
```
allRecipes
  → searchRecipes(search)
  → filter by category
  → if sort === "favorites": keep only favorited, sort by favoritedAt or order
  → else: sort by order (asc/desc) if set
  → paginate (6 per page)
```

**Auto-refresh:** Unchanged from A3 — shuffles recipes every 5 seconds when no explicit sort is active.

### `RecipeForm.jsx` (updated)
- Added a **Category** field (`<select>`: Breakfast, Lunch, Dinner, Dessert, Drink)
- Calls `revalidator.revalidate()` after successful submission, triggering the route loader to re-fetch data and update the live recipe list without a full page reload
- Draft auto-save now includes the `category` field
- Uses `FormInput` and `FormTextarea` sub-components for DRY markup
- Uses `useRecipeValidation` hook for email validation

### New Components Summary

| Component | Purpose |
|---|---|
| `CategoryDropdown` | `<select>` to filter the recipe list by category |
| `OrderDropdown` | `<select>` for A→Z / Z→A alphabetical order |
| `RecipeStats` | Stats dashboard above the recipe grid |
| `form/FormInput` | Reusable `<label>` + `<input>` wrapper |
| `form/FormTextarea` | Reusable `<label>` + `<textarea>` wrapper |

---

## 7. Component Reference

### `RecipeCard`

| Prop | Type | Description |
|---|---|---|
| `recipe` | `object` | A single recipe object |
| `isFavorite` | `boolean` | Whether the recipe is currently favourited |
| `onToggleFavorite` | `function` | Callback: `(recipeId) => void` |

Renders an image, recipe name, ingredients, instructions, and a favourite star toggle. In A4, `isFavorite` and `onToggleFavorite` are passed down from `RecipeIndex`.

---

### `RecipeForm`

**Props:** None (self-contained).

| State Variable | Purpose |
|---|---|
| `email` | Email field value |
| `title` | Recipe title field value |
| `category` | Selected category (A4+) |
| `ingredients` | Raw comma-separated ingredient string |
| `instructions` | Instructions textarea value |
| `image` | Object URL of selected file (or `null`) |
| `message` | Success / error feedback string |
| `status` | `""` / `"loading"` / `"success"` / `"error"` |

---

### `RecipeList`

**Props (A4):**

| Prop | Type | Description |
|---|---|---|
| `recipes` | `array` | Full recipe list from loader |
| `favorites` | `array` | Array of `{ id, favoritedAt }` objects |
| `onToggleFavorite` | `function` | Callback to toggle a favourite |

Internally manages all filter/sort/page state via `useSearchParams`.

---

### `RecipeStats`

| Prop | Type | Description |
|---|---|---|
| `recipes` | `array` | Full recipe list |
| `favorites` | `array` | Current favourites array |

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
| `value` | `string` | `""` or `"favorites"` |
| `onChange` | `function` | Called with new value on change |

---

### `CategoryDropdown`

| Prop | Type | Description |
|---|---|---|
| `categories` | `string[]` | Sorted list of unique category values |
| `value` | `string` | Currently selected category |
| `onChange` | `function` | Called with selected category on change |

---

### `OrderDropdown`

| Prop | Type | Description |
|---|---|---|
| `value` | `string` | `""`, `"asc"`, or `"desc"` |
| `onChange` | `function` | Called with new value on change |

---

### `SearchBar`

| Prop | Type | Description |
|---|---|---|
| `value` | `string` | Controlled input value |
| `onChange` | `function` | Called with new string value on change |

---

### `NavigationBar` / `Navbar`

**Props:** None. Uses `NavLink` for active-state styling automatically. Links to Home, Recipes, Add Recipe (Contact), and About.

---

## 8. Utility & Hook Reference

### `storage.js`

```js
saveFormDraft(data)       // saves object to localStorage["formDraft"] as JSON
loadFormDraft()           // parses and returns localStorage["formDraft"], or {}
clearFormDraft()          // removes localStorage["formDraft"]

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

### `recipeData.js`

```js
getAllRecipes()        // merges + normalises JSON and localStorage recipes
getRecipeById(id)      // finds a single recipe by id (string or number)
```

---

### `recipeLoader.js` (A4)

```js
recipeLoader()   // used as a React Router route loader
                 // returns { recipes: getAllRecipes() }
```

---

### `validation.js` (A4)

```js
validateRecipeEmail(email)   // returns boolean; wraps validator.isEmail
```

---

### `helpers.js` (A4)

```js
splitIngredients(ingredients)  // splits comma-separated string into trimmed array
```

---

### `useRecipeValidation` hook (A4)

```js
const { validateEmail } = useRecipeValidation();
// validateEmail(email) → boolean
```

A thin custom hook that exposes `validateRecipeEmail` from `validation.js`.

---

## 9. Data Model

### Static Recipe (`recipes.json`)

```json
{
  "id": 1,
  "name": "Spaghetti Bolognese",
  "title": "Spaghetti Bolognese",
  "category": "Dinner",
  "tags": ["pasta", "italian"],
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
  "category": "Breakfast",
  "ingredients": ["flour", "sugar", "eggs"],
  "instructions": "Mix and bake.",
  "image": "blob:http://localhost:5173/...",
  "dateAdded": "2026-04-05"
}
```

> `id` is `Date.now()` at submission time. `image` is a temporary blob URL — it will not persist across sessions.

### Favourite Entry (localStorage)

```json
{
  "id": 1,
  "favoritedAt": "2026-04-10T14:32:00.000Z"
}
```

---

## 10. State Management

This project uses **local component state only** (no Redux, Context, or Zustand). Cross-session persistence is handled entirely via `localStorage`. From Assignment 4, filter/sort/page state also lives in the URL query string.

| Data | Storage | Scope |
|---|---|---|
| Recipe list (JSON + user) | Route loader → `useRouteLoaderData` | App lifetime; revalidated on form submit |
| User-submitted recipes | `localStorage["recipes"]` | Persistent across sessions |
| Form draft | `localStorage["formDraft"]` | Persistent, cleared on submit |
| Favourites | `localStorage["favorites"]` | Persistent across sessions |
| Search query | URL param `?search=` | Persists across navigation |
| Sort mode | URL param `?sort=` | Persists across navigation |
| Sort order | URL param `?order=` | Persists across navigation |
| Category filter | URL param `?category=` | Persists across navigation |
| Current page | URL param `?page=` | Persists across navigation |

---

## 11. Getting Started

### Live Demo

The latest version (Assignment 4) is deployed on Vercel:

**[https://interactive-recipe-book-sigma.vercel.app/](https://interactive-recipe-book-sigma.vercel.app/)**

No setup required — visit the link to use the app directly in your browser.

---

### Prerequisites
- Node.js 18+
- npm 9+

### Installation & Development

The recommended starting point is **Assignment 4**, which represents the most complete version of the app.

```bash
# Clone the repository
git clone https://github.com/Praharnish/interactive-recipe-book.git

# Navigate to Assignment 4
cd "interactive-recipe-book/Assignment 4/interactive-recipe-book"

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` by default.

To run an earlier assignment, replace `Assignment 4` with `Assignment 3`, `Aassignment 2`, or `Aassignment 1` in the path above. Each folder is a fully self-contained, independently runnable project.

### Available Scripts

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Starts Vite HMR dev server |
| Production build | `npm run build` | Outputs to `dist/` |
| Preview build | `npm run preview` | Serves the production build locally |
| Lint | `npm run lint` | Runs ESLint across all source files |

### Dependencies (Assignment 4)

| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.0 | UI library |
| `react-dom` | ^19.2.0 | DOM renderer |
| `react-router-dom` | ^7.13.2 | Client-side routing and data APIs |
| `bootstrap` | ^5.3.8 | CSS framework |
| `validator` | ^13.15.26 | Email validation in form |
| `vite` | ^7.2.4 | Build tool and dev server |

---

## 12. Evolution Summary

```
Assignment 1            Assignment 2              Assignment 3              Assignment 4
──────────────          ──────────────            ──────────────            ──────────────
Static display    →     + Live search         →   + React Router        →   + createBrowserRouter
Add recipe form         + A→Z / Z→A sort          + Multi-page views        + Route loaders
Email validation        + Pagination (4/page)      + Recipe detail page      + useRouteLoaderData
Draft auto-save         + Auto-refresh (3s)        + Auto-refresh (5s)       + useRevalidator
Favourite toggle        + SortDropdown             + NavigationBar           + URL-synced filters
localStorage CRUD       + recipefilter.js          + 404 fallback            + Category filter
                                                   + recipeData.js           + Favourites sort mode
                                                                             + RecipeStats dashboard
                                                                             + Contact/Add Recipe page
                                                                             + FormInput / FormTextarea
                                                                             + useRecipeValidation hook
                                                                             + validation.js / helpers.js
                                                                             + recipeLoader.js
```

Each assignment is a standalone, runnable project. **Assignment 4** is the most complete version and is the recommended starting point for further development.
