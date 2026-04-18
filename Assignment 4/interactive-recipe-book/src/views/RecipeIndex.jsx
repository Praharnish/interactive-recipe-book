/**
 * File: src/views/RecipeIndex.jsx
 * Purpose: Part of the Interactive Recipe Book application.
 */

import { useMemo, useState } from "react";
import { useRouteLoaderData } from "react-router-dom";
import RecipeList from "../components/RecipeList";
import RecipeStats from "../components/RecipeStats";
import { loadFavorites, saveFavorites } from "../utils/storage";

const RecipeIndex = () => {
  const loaderData = useRouteLoaderData("root");
  const recipes = useMemo(() => loaderData?.recipes || [], [loaderData]);
  const [favorites, setFavorites] = useState(() => loadFavorites());

  const handleToggleFavorite = (recipeId) => {
    const isAlreadyFavorite = favorites.some(
      (favorite) => String(favorite.id) === String(recipeId)
    );

    let updatedFavorites;

    if (isAlreadyFavorite) {
      updatedFavorites = favorites.filter(
        (favorite) => String(favorite.id) !== String(recipeId)
      );
    } else {
      updatedFavorites = [
        ...favorites,
        {
          id: recipeId,
          favoritedAt: new Date().toISOString(),
        },
      ];
    }

    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);
  };

  return (
    <>
      <h1 className="mb-4">Recipes</h1>
      <RecipeStats recipes={recipes} favorites={favorites} />
      <RecipeList
        recipes={recipes}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />
    </>
  );
};

export default RecipeIndex;

