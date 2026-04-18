# Interactive Recipe Book

Modern React single-page application for browsing, filtering, favoriting, and submitting recipes.

## Live Demo

https://interactive-recipe-book-sigma.vercel.app/

## Overview

This project is the Assignment 4 version of Interactive Recipe Book. It demonstrates practical frontend architecture using nested routes, route loaders, local persistence, and reusable UI components.

## Highlights

- Multi-view routing with React Router
- Recipe listing with search, category filter, favorites view, and sorting
- URL query parameter driven list state (search, filter, sort, pagination)
- Recipe detail pages with favorite toggle
- Add Recipe form with validation and draft auto-save
- LocalStorage persistence for recipes, favorites, and drafts
- Recipe statistics dashboard

## Tech Stack

- React 19
- Vite 7
- React Router DOM 7
- Bootstrap 5
- validator
- ESLint 9

## Assignment 4 App Path

Assignment 4/interactive-recipe-book

## Quick Start

1. Move into the Assignment 4 app folder.

```bash
cd "Assignment 4/interactive-recipe-book"
```

2. Install dependencies.

```bash
npm install
```

3. Run development server.

```bash
npm run dev
```

4. Open the local URL shown by Vite.

## Available Scripts

| Command | Description |
| --- | --- |
| npm run dev | Start Vite development server |
| npm run build | Create production build |
| npm run preview | Preview the production build locally |
| npm run lint | Run ESLint checks |

## Route Map

- / : Home page
- /recipes : Recipe listing page
- /recipes/:id : Recipe detail page
- /contact : Add Recipe page
- /about : About page
- * : 404 Not Found

## Feature Details

### Recipe Discovery

- Loads recipes from bundled JSON and user-submitted local recipes
- Supports text search by title and ingredients
- Supports category filtering and title ordering
- Supports favorites-only mode
- Paginates results (6 recipes per page)

### Favorites

- Favorite toggle available in both listing cards and detail page
- Favorites persisted in localStorage
- Favorite timestamps retained to support consistent ordering

### Add Recipe Workflow

- Form fields: email, title, category, ingredients, instructions, image
- Email validation via validator
- Ingredient input transformed to an array before persistence
- Demo POST request sent to JSONPlaceholder
- Successful submissions are stored locally and appear in the list

### Draft Persistence

- Form draft auto-saves while typing
- Draft is restored when user revisits the form
- Draft is cleared after successful submission

### Statistics Panel

- Total recipes
- Unique categories/tags
- Most common category/tag
- Favorited recipe count

## Data and Persistence

- Seed data file: src/data/recipes.json
- Added recipes key: localStorage["recipes"]
- Favorites key: localStorage["favorites"]
- Form draft key: localStorage["formDraft"]

## Authors

- Harnish Prajapati
- Krish Patel
