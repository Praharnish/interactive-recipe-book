// Author: Harnish Prajapati, Krish Patel



import { getAllRecipes } from "./recipeData";

export const recipeLoader = () => {
  return { recipes: getAllRecipes() };
};


