import { getAllRecipes } from "./recipeData";

export const recipeLoader = () => {
  return { recipes: getAllRecipes() };
};
