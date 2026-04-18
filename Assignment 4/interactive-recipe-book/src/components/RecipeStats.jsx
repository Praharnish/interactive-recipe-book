import { useEffect, useMemo, useState } from "react";
import { loadFavorites } from "../utils/storage";

const RecipeStats = ({ recipes }) => {
  const [favorites, setFavorites] = useState(() => loadFavorites());

  useEffect(() => {
    const syncFavorites = () => {
      setFavorites(loadFavorites());
    };

    window.addEventListener("favorites-updated", syncFavorites);
    window.addEventListener("storage", syncFavorites);

    return () => {
      window.removeEventListener("favorites-updated", syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  const stats = useMemo(() => {
    const labels = recipes
      .map((recipe) => {
        const values = [];

        if (recipe.category) {
          values.push(recipe.category);
        }

        if (Array.isArray(recipe.tags)) {
          values.push(...recipe.tags);
        }

        return values;
      })
      .reduce((allLabels, recipeLabels) => allLabels.concat(recipeLabels), [])
      .filter((label) => Boolean(label));

    const labelCounts = labels.reduce((acc, label) => {
      acc[label] = (acc[label] || 0) + 1;
      return acc;
    }, {});

    const mostCommon = Object.entries(labelCounts).reduce(
      (currentBest, [label, count]) => {
        if (count > currentBest.count) {
          return { label, count };
        }

        return currentBest;
      },
      { label: "N/A", count: 0 }
    );

    const recipeIdLookup = recipes.reduce((acc, recipe) => {
      acc[String(recipe.id)] = true;
      return acc;
    }, {});

    const favoritedCount = favorites
      .map((favorite) => String(favorite.id))
      .filter((favoriteId) => Boolean(recipeIdLookup[favoriteId]))
      .reduce((count) => count + 1, 0);

    return {
      totalRecipes: recipes.length,
      uniqueLabelCount: Object.keys(labelCounts).length,
      mostCommonLabel: mostCommon.label,
      favoritedCount,
    };
  }, [recipes, favorites]);

  return (
    <section className="mb-4">
      <div className="row g-3">
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Total Recipes</h6>
              <p className="fs-4 mb-0">{stats.totalRecipes}</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Unique Categories/Tags</h6>
              <p className="fs-4 mb-0">{stats.uniqueLabelCount}</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Most Common Category/Tag</h6>
              <p className="fs-4 mb-0">{stats.mostCommonLabel}</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Favorited Recipes</h6>
              <p className="fs-4 mb-0">{stats.favoritedCount}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecipeStats;
