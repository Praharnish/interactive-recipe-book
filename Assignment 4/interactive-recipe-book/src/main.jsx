// Author: Harnish Prajapati, Krish Patel



import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import AppLayout from "./views/AppLayout";
import Home from "./views/Home";
import RecipeLayout from "./views/RecipeLayout";
import RecipeIndex from "./views/RecipeIndex";
import RecipeDetail from "./views/RecipeDetail";
import About from "./views/About";
import Contact from "./views/Contact";
import NotFound from "./views/NotFound";
import { recipeLoader } from "./utils/recipeLoader";

const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    loader: recipeLoader,
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "recipes",
        element: <RecipeLayout />,
        children: [
          {
            index: true,
            element: <RecipeIndex />,
          },
          {
            path: ":id",
            element: <RecipeDetail />,
          },
        ],
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

