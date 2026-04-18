// Author: Harnish Prajapati, Krish Patel


import recipesData from "../data/recipes.json";

export const getAllRecipes = () => {
  const localRecipes = JSON.parse(localStorage.getItem("recipes")) || [];

  const normalizedJsonRecipes = recipesData.map((recipe) => ({
    ...recipe,
    title: recipe.title || recipe.name,
    dateAdded: recipe.dateAdded || "2026-03-01",
  }));

  const normalizedLocalRecipes = localRecipes.map((recipe) => ({
    ...recipe,
    title: recipe.title || recipe.name,
    dateAdded: recipe.dateAdded || new Date().toISOString().split("T")[0],
  }));

  return [...normalizedJsonRecipes, ...normalizedLocalRecipes];
};

