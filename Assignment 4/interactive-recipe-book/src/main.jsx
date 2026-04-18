import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";
import HomeView from "./views/HomeView";
import RecipesView from "./views/RecipesView";
import RecipeDetailView from "./views/RecipeDetailView";
import AboutView from "./views/AboutView";
import NotFoundView from "./views/NotFoundView";
import { recipesLoader } from "./utils/recipeData";

const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    loader: recipesLoader,
    element: <App />,
    children: [
      {
        index: true,
        element: <HomeView />,
      },
      {
        path: "recipes",
        element: <RecipesView />,
      },
      {
        path: "recipes/:id",
        element: <RecipeDetailView />,
      },
      {
        path: "about",
        element: <AboutView />,
      },
      {
        path: "*",
        element: <NotFoundView />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);